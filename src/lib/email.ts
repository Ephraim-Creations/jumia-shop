import nodemailer from 'nodemailer';
import { Resend } from 'resend';
import { formatPrice } from '@/data/products';

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export interface OrderEmailPayload {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  deliveryLocation: string;
  deliveryNote?: string | null;
  paymentMethod: string;
  paymentStatus: string;
  totalAmount: number;
  items: {
    productName: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }[];
}

function getGmailTransport() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
}

async function sendViaGmail({ to, subject, html, text }: SendEmailParams) {
  const transport = getGmailTransport();
  if (!transport) return false;

  await transport.sendMail({
    from: `SokoHub <${process.env.GMAIL_USER}>`,
    to,
    subject,
    html,
    text,
  });
  return true;
}

export async function sendEmail(params: SendEmailParams): Promise<{
  delivered: boolean;
  provider: 'resend' | 'gmail' | 'console';
}> {
  const resendKey = process.env.RESEND_API_KEY;
  const emailFrom = process.env.EMAIL_FROM || 'SokoHub <onboarding@resend.dev>';
  const hasGmail = Boolean(
    process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD
  );
  const isResendSandbox = emailFrom.includes('onboarding@resend.dev');
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const recipient = params.to.trim().toLowerCase();

  // If Resend is still in sandbox mode (no custom domain yet) and Gmail SMTP fallback
  // is configured, route external recipients through Gmail so ANY user inbox works!
  if (hasGmail && (!resendKey || (isResendSandbox && recipient !== adminEmail))) {
    try {
      await sendViaGmail(params);
      return { delivered: true, provider: 'gmail' };
    } catch (err) {
      console.error('[email] Gmail SMTP send failed:', err);
    }
  }

  // Primary path: Resend
  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: emailFrom,
        to: params.to,
        subject: params.subject,
        html: params.html,
        text: params.text,
      });

      if (!error) {
        return { delivered: true, provider: 'resend' };
      }

      console.warn('[email] Resend returned error:', error.message);

      // Automatic fallback to Gmail SMTP if Resend rejects unverified recipient
      if (hasGmail) {
        await sendViaGmail(params);
        return { delivered: true, provider: 'gmail' };
      }
    } catch (err) {
      console.error('[email] Resend exception:', err);
      if (hasGmail) {
        try {
          await sendViaGmail(params);
          return { delivered: true, provider: 'gmail' };
        } catch (gmailErr) {
          console.error('[email] Gmail fallback failed:', gmailErr);
        }
      }
    }
  }

  // Safe dev fallback so auth/checkout never crashes without keys
  console.log(
    `\n[SokoHub Email Preview]\nTo: ${params.to}\nSubject: ${params.subject}\n${params.text || ''}\n`
  );
  return { delivered: false, provider: 'console' };
}

function wrapEmailLayout(title: string, bodyHtml: string): string {
  return `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; background:#f1f1f2; padding:32px 16px; color:#313133;">
    <div style="max-width:560px; margin:0 auto; background:#ffffff; border-radius:8px; overflow:hidden; border:1px solid #e6e6e8;">
      <div style="background:#2638b8; padding:20px 24px; color:#ffffff;">
        <div style="font-size:20px; font-weight:800; letter-spacing:-0.3px;">SokoHub</div>
        <div style="font-size:12px; opacity:0.92; margin-top:2px;">${title}</div>
      </div>
      <div style="padding:24px; font-size:14px; line-height:1.6;">
        ${bodyHtml}
      </div>
      <div style="padding:16px 24px; background:#fafafa; border-top:1px solid #ececee; font-size:12px; color:#75757a;">
        SokoHub Kenya · Prices in KSh · Need help? Reply to this email or chat on WhatsApp (+254 112 268 873).
      </div>
    </div>
  </div>`;
}

export async function sendAccountVerificationEmail({
  to,
  name,
  url,
}: {
  to: string;
  name: string;
  url: string;
}) {
  const html = wrapEmailLayout(
    'Confirm your SokoHub account',
    `
      <p>Hi <strong>${name || 'there'}</strong>,</p>
      <p>Welcome to SokoHub! Please confirm your email address so you can receive order receipts and track your deliveries.</p>
      <p style="margin:24px 0;">
        <a href="${url}" style="display:inline-block; background:#f68b1e; color:#ffffff; text-decoration:none; font-weight:700; padding:12px 22px; border-radius:4px;">
          Confirm Email Address
        </a>
      </p>
      <p style="font-size:12px; color:#75757a;">If the button doesn't work, copy and paste this link into your browser:<br/><a href="${url}" style="color:#bc5d00;">${url}</a></p>
    `
  );

  return sendEmail({
    to,
    subject: 'Confirm your SokoHub account',
    html,
    text: `Hi ${name || 'there'}, confirm your SokoHub account here: ${url}`,
  });
}

export async function sendPasswordResetEmail({
  to,
  name,
  url,
}: {
  to: string;
  name: string;
  url: string;
}) {
  const html = wrapEmailLayout(
    'Reset your password',
    `
      <p>Hi <strong>${name || 'there'}</strong>,</p>
      <p>We received a request to reset your SokoHub password. Click the button below to choose a new one:</p>
      <p style="margin:24px 0;">
        <a href="${url}" style="display:inline-block; background:#f68b1e; color:#ffffff; text-decoration:none; font-weight:700; padding:12px 22px; border-radius:4px;">
          Reset Password
        </a>
      </p>
      <p style="font-size:12px; color:#75757a;">If you didn't request this, you can safely ignore this email.<br/>Link: <a href="${url}" style="color:#bc5d00;">${url}</a></p>
    `
  );

  return sendEmail({
    to,
    subject: 'Reset your SokoHub password',
    html,
    text: `Reset your SokoHub password here: ${url}`,
  });
}

export async function sendOrderConfirmationEmail(order: OrderEmailPayload) {
  const rows = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:8px 0; border-bottom:1px solid #eeeeee;">${item.productName} × ${item.quantity}</td>
        <td style="padding:8px 0; border-bottom:1px solid #eeeeee; text-align:right; font-weight:600;">${formatPrice(item.lineTotal)}</td>
      </tr>`
    )
    .join('');

  const html = wrapEmailLayout(
    `Order Confirmation · ${order.orderNumber}`,
    `
      <p>Hi <strong>${order.customerName}</strong>,</p>
      <p>Thank you for shopping with SokoHub! Your order <strong>${order.orderNumber}</strong> has been received.</p>
      <table style="width:100%; border-collapse:collapse; margin:16px 0; font-size:13px;">
        ${rows}
        <tr>
          <td style="padding:12px 0 0; font-weight:700; font-size:15px;">Total</td>
          <td style="padding:12px 0 0; text-align:right; font-weight:800; font-size:15px; color:#bc5d00;">${formatPrice(order.totalAmount)}</td>
        </tr>
      </table>
      <p style="font-size:13px; color:#515156;">
        <strong>Delivery Location:</strong> ${order.deliveryLocation}<br/>
        ${order.deliveryNote ? `<strong>Note:</strong> ${order.deliveryNote}<br/>` : ''}
        <strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()} (${order.paymentStatus})
      </p>
    `
  );

  return sendEmail({
    to: order.customerEmail,
    subject: `Order Confirmed: ${order.orderNumber} (${formatPrice(order.totalAmount)})`,
    html,
    text: `Thank you ${order.customerName}! Your SokoHub order ${order.orderNumber} totaling ${formatPrice(order.totalAmount)} to ${order.deliveryLocation} has been received.`,
  });
}

export async function sendAdminOrderAlertEmail(order: OrderEmailPayload) {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) return { delivered: false, provider: 'console' as const };

  const itemsText = order.items
    .map((i) => `• ${i.productName} (${i.quantity} × ${formatPrice(i.unitPrice)}) = ${formatPrice(i.lineTotal)}`)
    .join('\n');

  const html = wrapEmailLayout(
    `New Order Alert · ${order.orderNumber}`,
    `
      <p>A new order has been placed on <strong>SokoHub</strong>:</p>
      <p style="font-size:13px;">
        <strong>Order #:</strong> ${order.orderNumber}<br/>
        <strong>Customer:</strong> ${order.customerName} (${order.customerEmail})<br/>
        <strong>Location:</strong> ${order.deliveryLocation}<br/>
        ${order.deliveryNote ? `<strong>Note:</strong> ${order.deliveryNote}<br/>` : ''}
        <strong>Payment:</strong> ${order.paymentMethod.toUpperCase()} · ${order.paymentStatus}<br/>
        <strong>Total:</strong> <strong style="color:#bc5d00;">${formatPrice(order.totalAmount)}</strong>
      </p>
      <pre style="background:#fafafa; border:1px solid #ececee; padding:12px; border-radius:4px; font-size:12px; white-space:pre-wrap;">${itemsText}</pre>
    `
  );

  return sendEmail({
    to: adminEmail,
    subject: `[New Order] ${order.orderNumber} — ${formatPrice(order.totalAmount)} from ${order.customerName}`,
    html,
    text: `New SokoHub order ${order.orderNumber}\nCustomer: ${order.customerName} (${order.customerEmail})\nLocation: ${order.deliveryLocation}\nTotal: ${formatPrice(order.totalAmount)}\n\n${itemsText}`,
  });
}
