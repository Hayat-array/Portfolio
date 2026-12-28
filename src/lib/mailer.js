import nodemailer from 'nodemailer';

let cachedTransporter;

function sanitizeHeaderValue(value = '') {
  return String(value).replace(/[\r\n]+/g, ' ').trim();
}

function getFormattedFromAddress() {
  const raw = String(process.env.SMTP_FROM || process.env.SMTP_USER || '').trim();
  if (!raw) return '';
  if (raw.includes('<') && raw.includes('>')) return sanitizeHeaderValue(raw);
  const displayName = sanitizeHeaderValue(process.env.SMTP_FROM_NAME || 'AI, Full-Stack & ML Engineer').replace(/"/g, '');
  return `"${displayName}" <${raw}>`;
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parsePort(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function isSmtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

function isMailerConfigured() {
  return Boolean(
    isSmtpConfigured() &&
      (process.env.ADMIN_NOTIFY_EMAIL || process.env.ADMIN_EMAIL || process.env.CONTACT_EMAIL || process.env.SMTP_USER || 'Hayatali123786@gmail.com')
  );
}

function getTransporter() {
  if (cachedTransporter) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parsePort(process.env.SMTP_PORT, 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return cachedTransporter;
}

export async function sendAdminNewMessageNotification({ name, email, message, createdAt }) {
  if (!isMailerConfigured()) {
    console.warn('Email notification skipped: SMTP settings or an admin recipient email are missing.');
    return { success: false, skipped: true };
  }

  const transporter = getTransporter();
  const targetEmail =
    process.env.ADMIN_NOTIFY_EMAIL ||
    process.env.ADMIN_EMAIL ||
    process.env.CONTACT_EMAIL ||
    process.env.SMTP_USER ||
    'Hayatali123786@gmail.com';
  const fromEmail = getFormattedFromAddress();
  const receivedAt = new Date(createdAt || new Date()).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);
  const safeTargetEmail = escapeHtml(targetEmail);

  const subject = sanitizeHeaderValue(`📩 New portfolio message from ${name}`);
  const text = [
    'You received a new message from your portfolio contact form.',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Received: ${receivedAt}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; line-height: 1.6; color: #111827;">
      <h2 style="margin: 0 0 12px;">📩 New Portfolio Message</h2>
      <p style="margin: 0 0 12px;">Someone sent you a new message from your contact form.</p>
      <table style="border-collapse: collapse; margin-bottom: 16px;">
        <tr>
          <td style="padding: 4px 8px 4px 0;"><strong>Name:</strong></td>
          <td style="padding: 4px 0;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 4px 8px 4px 0;"><strong>Email:</strong></td>
          <td style="padding: 4px 0;">${safeEmail}</td>
        </tr>
        <tr>
          <td style="padding: 4px 8px 4px 0;"><strong>Received:</strong></td>
          <td style="padding: 4px 0;">${receivedAt}</td>
        </tr>
      </table>
      <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
      <div style="padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; white-space: pre-wrap;">${safeMessage}</div>
      <p style="margin: 16px 0 0;">Delivered to: <a href="mailto:${safeTargetEmail}">${safeTargetEmail}</a></p>
    </div>
  `;

  await transporter.sendMail({
    from: fromEmail,
    to: targetEmail,
    replyTo: email,
    subject,
    text,
    html,
  });

  return { success: true };
}

export async function sendChatAuthOtp({ email, otp, expiresAt }) {
  if (!isSmtpConfigured()) {
    console.warn('Chat auth OTP email skipped: SMTP env vars are missing.');
    return { success: false, skipped: true };
  }

  const transporter = getTransporter();
  const fromEmail = getFormattedFromAddress();
  const safeEmail = escapeHtml(email);
  const safeOtp = escapeHtml(otp);
  const expiresText = new Date(expiresAt || new Date()).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://codewithhsquare.vercel.app').replace(/\/$/, '');
  const logoUrl = `${siteUrl}/favico.png`;
  const subject = 'AI, Full-Stack & ML Engineer — Verification Code';
  const text = [
    'AI, Full-Stack & ML Engineer',
    '',
    'Use this code to complete your private chat verification:',
    '',
    `OTP: ${otp}`,
    `Expires: ${expiresText}`,
    '',
    'Never share this code with anyone. If you did not request it, you can ignore this email.',
  ].join('\n');

  const html = `
    <div style="margin: 0; padding: 28px 16px; background-color: #0b0e1a; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;">
      <div style="max-width: 480px; margin: 0 auto; border-radius: 18px; overflow: hidden; border: 1px solid #2b234a; background-color: #121629; box-shadow: 0 20px 50px rgba(0,0,0,0.45);">
        <div style="height: 4px; background: linear-gradient(90deg, #6366f1 0%, #8400ff 50%, #d400ff 100%);"></div>
        <div style="padding: 28px 28px 24px;">
          <table role="presentation" style="border-collapse: collapse; margin-bottom: 22px;">
            <tr>
              <td style="padding-right: 12px; vertical-align: middle;">
                <img src="${escapeHtml(logoUrl)}" alt="Logo" width="38" height="38" style="display: block; width: 38px; height: 38px; border-radius: 10px; border: 1px solid rgba(212,0,255,0.35);" />
              </td>
              <td style="vertical-align: middle;">
                <div style="font-size: 14px; font-weight: 700; color: #f8fafc; letter-spacing: -0.01em;">AI, Full-Stack &amp; ML Engineer</div>
                <div style="font-size: 11px; color: #a78bfa; margin-top: 2px;">Secure Private Chat Verification</div>
              </td>
            </tr>
          </table>

          <h1 style="margin: 0 0 10px; font-size: 20px; font-weight: 700; color: #f8fafc; letter-spacing: -0.02em;">Your verification code</h1>
          <p style="margin: 0 0 18px; font-size: 13px; line-height: 1.6; color: #cbd5e1;">
            Use the one-time code below to verify your email address for <strong style="color: #e2e8f0;">${safeEmail}</strong>.
          </p>

          <div style="margin: 0 0 18px; padding: 18px 16px; border-radius: 14px; background: #0b0f1f; border: 1px solid rgba(132,0,255,0.45); text-align: center;">
            <span style="font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace; font-size: 32px; font-weight: 700; letter-spacing: 8px; color: #f5f3ff;">${safeOtp}</span>
          </div>

          <p style="margin: 0 0 14px; font-size: 12px; color: #94a3b8;">
            This code expires on <strong style="color: #e2e8f0;">${escapeHtml(expiresText)}</strong>.
          </p>

          <div style="padding: 12px 14px; border-radius: 10px; background: rgba(99,102,241,0.08); border: 1px solid rgba(99,102,241,0.22); font-size: 11px; line-height: 1.5; color: #94a3b8;">
            <strong style="color: #c4b5fd;">Security note:</strong> Never share this code with anyone. If you did not request it, you can safely ignore this email.
          </div>
        </div>
        <div style="padding: 14px 28px; border-top: 1px solid #1f2440; background-color: #0e1222; font-size: 11px; color: #64748b; text-align: center;">
          Sent securely by <a href="${escapeHtml(siteUrl)}" style="color: #a78bfa; text-decoration: none;">codewithhsquare.vercel.app</a>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: fromEmail,
    to: email,
    subject,
    text,
    html,
  });

  return { success: true };
}

export async function sendAdminReplyToUserEmail({
  toEmail,
  toName,
  replyMessage,
  threadHistory = [],
  siteUrl = '',
}) {
  if (!toEmail) {
    return { success: false, skipped: true, reason: 'User email is missing.' };
  }

  if (!isSmtpConfigured()) {
    return {
      success: false,
      skipped: true,
      reason: 'SMTP settings (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS) are not configured.',
    };
  }

  const transporter = getTransporter();
  const fromEmail = getFormattedFromAddress();
  const recipientName = toName || 'there';

  const recentContext = (threadHistory || []).slice(-8);
  const lastUserMsg = [...recentContext].reverse().find((m) => m.sender === 'user');
  const subjectSnippet = lastUserMsg?.message
    ? `: "${lastUserMsg.message.slice(0, 45)}${lastUserMsg.message.length > 45 ? '...' : ''}"`
    : '';
  const subject = sanitizeHeaderValue(`Re: Your message on Hayat Ali's Portfolio${subjectSnippet}`);

  const contextLines = recentContext.map((m) => {
    const who = m.sender === 'admin' ? 'Hayat Ali (Admin)' : recipientName;
    const when = m.createdAt
      ? new Date(m.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
      : '';
    return `[${who}${when ? ` - ${when}` : ''}]: ${m.message}`;
  });

  const text = [
    `Hi ${recipientName},`,
    '',
    'Hayat Ali replied to your message:',
    '',
    replyMessage,
    '',
    ...(contextLines.length > 0
      ? ['--- Conversation Context ---', ...contextLines, '']
      : []),
    ...(siteUrl ? [`View full conversation: ${siteUrl}/chat`] : []),
  ].join('\n');

  const cleanSiteUrl = (siteUrl || process.env.NEXT_PUBLIC_SITE_URL || 'https://codewithhsquare.vercel.app').replace(/\/$/, '');
  const logoUrl = `${cleanSiteUrl}/favico.png`;

  const contextHtml = recentContext
    .map((m) => {
      const isAdmin = m.sender === 'admin';
      const who = isAdmin ? 'AI, Full-Stack &amp; ML Engineer' : `${escapeHtml(recipientName)} (You)`;
      const when = m.createdAt
        ? new Date(m.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
        : '';
      const bg = isAdmin ? 'rgba(132,0,255,0.12)' : '#0b0f1f';
      const border = isAdmin ? 'rgba(212,0,255,0.35)' : '#1f2640';
      return `
        <div style="padding: 10px 12px; margin-bottom: 8px; border-radius: 10px; background: ${bg}; border: 1px solid ${border};">
          <div style="font-size: 11px; color: #94a3b8; margin-bottom: 4px;">
            <strong style="color: ${isAdmin ? '#e879f9' : '#e2e8f0'};">${who}</strong>${when ? ` &bull; ${escapeHtml(when)}` : ''}
          </div>
          <div style="white-space: pre-wrap; color: #e2e8f0; font-size: 13px; line-height: 1.5;">${escapeHtml(m.message)}</div>
        </div>
      `;
    })
    .join('');

  const html = `
    <div style="margin: 0; padding: 28px 16px; background-color: #0b0e1a; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;">
      <div style="max-width: 560px; margin: 0 auto; border-radius: 18px; overflow: hidden; border: 1px solid #2b234a; background-color: #121629; box-shadow: 0 20px 50px rgba(0,0,0,0.45);">
        <div style="height: 4px; background: linear-gradient(90deg, #6366f1 0%, #8400ff 50%, #d400ff 100%);"></div>
        <div style="padding: 26px 26px 22px;">
          <table role="presentation" style="border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding-right: 12px; vertical-align: middle;">
                <img src="${escapeHtml(logoUrl)}" alt="Logo" width="36" height="36" style="display: block; width: 36px; height: 36px; border-radius: 10px; border: 1px solid rgba(212,0,255,0.35);" />
              </td>
              <td style="vertical-align: middle;">
                <div style="font-size: 14px; font-weight: 700; color: #f8fafc;">AI, Full-Stack &amp; ML Engineer</div>
                <div style="font-size: 11px; color: #a78bfa; margin-top: 2px;">New Reply to Your Message</div>
              </td>
            </tr>
          </table>

          <p style="margin: 0 0 12px; font-size: 13px; color: #cbd5e1;">Hi <strong style="color: #f8fafc;">${escapeHtml(recipientName)}</strong>,</p>
          <div style="padding: 14px 16px; border-radius: 12px; background: #0b0f1f; border: 1px solid rgba(132,0,255,0.5); margin-bottom: 18px; white-space: pre-wrap; font-size: 14px; line-height: 1.6; color: #f8fafc;">
            ${escapeHtml(replyMessage)}
          </div>

          <a href="${escapeHtml(cleanSiteUrl)}/chat" style="display: inline-block; padding: 10px 18px; border-radius: 10px; background: linear-gradient(135deg, #6d28d9 0%, #8400ff 52%, #c026d3 100%); color: #ffffff; font-size: 12px; font-weight: 600; text-decoration: none;">Open Private Chat &rarr;</a>

          ${
            contextHtml
              ? `
            <div style="margin-top: 22px; padding-top: 16px; border-top: 1px solid #1f2440;">
              <p style="margin: 0 0 10px; font-size: 10px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.1em;">
                Conversation Context
              </p>
              ${contextHtml}
            </div>
          `
              : ''
          }
        </div>
        <div style="padding: 13px 26px; border-top: 1px solid #1f2440; background-color: #0e1222; font-size: 11px; color: #64748b; text-align: center;">
          Sent securely by <a href="${escapeHtml(cleanSiteUrl)}" style="color: #a78bfa; text-decoration: none;">codewithhsquare.vercel.app</a>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    subject,
    text,
    html,
  });

  return { success: true };
}
