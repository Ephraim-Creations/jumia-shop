import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import { headers } from 'next/headers';
import { getDb, isDatabaseConfigured } from '@/db';
import * as schema from '@/db/schema';
import {
  sendAccountVerificationEmail,
  sendPasswordResetEmail,
} from '@/lib/email';

function createAuth() {
  const db = getDb();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  return betterAuth({
    database: drizzleAdapter(db, {
      provider: 'pg',
      schema,
    }),
    secret: process.env.BETTER_AUTH_SECRET || 'dev-fallback-secret-change-in-prod',
    baseURL: process.env.BETTER_AUTH_URL || undefined,
    trustedOrigins: [
      'https://jumia-shop-tau.vercel.app',
      'https://*.vercel.app',
      'http://localhost:3000',
      'http://localhost:8080',
    ],
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: false,
      sendResetPassword: async ({ user, url }) => {
        await sendPasswordResetEmail({
          to: user.email,
          name: user.name,
          url,
        });
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ user, url }) => {
        await sendAccountVerificationEmail({
          to: user.email,
          name: user.name,
          url,
        });
      },
    },
    user: {
      additionalFields: {
        role: {
          type: 'string',
          required: false,
          defaultValue: 'customer',
          input: false,
        },
        phone: {
          type: 'string',
          required: false,
        },
        defaultLocation: {
          type: 'string',
          required: false,
        },
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (newUser) => {
            // Automatically grant admin role if signing up with ADMIN_EMAIL
            if (
              adminEmail &&
              newUser.email.trim().toLowerCase() === adminEmail
            ) {
              return { data: { ...newUser, role: 'admin' } };
            }
            return { data: newUser };
          },
        },
      },
    },
    session: {
      cookieCache: {
        enabled: true,
        maxAge: 5 * 60,
      },
    },
    plugins: [nextCookies()],
  });
}

let _auth: ReturnType<typeof createAuth> | null = null;

export function getAuth() {
  if (!_auth) {
    _auth = createAuth();
  }
  return _auth;
}

export async function getServerSession() {
  if (!isDatabaseConfigured()) return null;
  try {
    const auth = getAuth();
    return await auth.api.getSession({
      headers: await headers(),
    });
  } catch {
    return null;
  }
}
