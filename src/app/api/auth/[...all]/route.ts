import { NextRequest, NextResponse } from 'next/server';
import { toNextJsHandler } from 'better-auth/next-js';
import { getAuth } from '@/lib/auth';
import { isDatabaseConfigured } from '@/db';

export async function GET(request: NextRequest) {
  if (!isDatabaseConfigured()) {
    // Gracefully return null session until Neon Postgres DATABASE_URL is attached
    if (request.nextUrl.pathname.endsWith('/get-session')) {
      return NextResponse.json(null, { status: 200 });
    }
    return NextResponse.json(
      { error: 'Database not configured yet.' },
      { status: 503 }
    );
  }
  const handler = toNextJsHandler(getAuth());
  return handler.GET(request);
}

export async function POST(request: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'Database not configured yet. Connect Neon Postgres on Vercel to enable login.' },
      { status: 503 }
    );
  }
  const handler = toNextJsHandler(getAuth());
  return handler.POST(request);
}
