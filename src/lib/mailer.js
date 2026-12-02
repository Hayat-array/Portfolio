import nodemailer from 'nodemailer';

let cachedTransporter;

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
  const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER;
  const receivedAt = new Date(createdAt || new Date()).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);
  const safeTargetEmail = escapeHtml(targetEmail);

  const subject = `📩 New portfolio message from ${name}`;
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
  const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER;
  const safeEmail = escapeHtml(email);
  const safeOtp = escapeHtml(otp);
  const expiresText = new Date(expiresAt || new Date()).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const subject = 'Your Private Chat Login Code';
  const text = [
    'Use this code to complete your private chat login/signup:',
    '',
    `OTP: ${otp}`,
    `Expires: ${expiresText}`,
    '',
    'If you did not request this code, you can ignore this email.',
  ].join('\n');

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; line-height: 1.6; color: #111827;">
      <h2 style="margin: 0 0 12px;">Private Chat Verification</h2>
      <p style="margin: 0 0 12px;">Use the OTP below to continue your private chat authentication.</p>
      <p style="margin: 0 0 12px;"><strong>Email:</strong> ${safeEmail}</p>
      <div style="display: inline-block; padding: 10px 14px; border-radius: 8px; background: #111827; color: #ffffff; font-size: 22px; letter-spacing: 3px; font-weight: 700;">
        ${safeOtp}
      </div>
      <p style="margin: 12px 0 0;">Expires at: ${expiresText}</p>
      <p style="margin: 12px 0 0; color: #6b7280;">If you did not request this code, you can ignore this email.</p>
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
  const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER;
  const recipientName = toName || 'there';

  const recentContext = (threadHistory || []).slice(-8);
  const lastUserMsg = [...recentContext].reverse().find((m) => m.sender === 'user');
  const subjectSnippet = lastUserMsg?.message
    ? `: "${lastUserMsg.message.slice(0, 45)}${lastUserMsg.message.length > 45 ? '...' : ''}"`
    : '';
  const subject = `Re: Your message on Hayat Ali's Portfolio${subjectSnippet}`;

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

  const contextHtml = recentContext
    .map((m) => {
      const who = m.sender === 'admin' ? 'Hayat Ali (Admin)' : `${escapeHtml(recipientName)} (You)`;
      const when = m.createdAt
        ? new Date(m.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
        : '';
      const bg = m.sender === 'admin' ? '#ede9fe' : '#f3f4f6';
      const border = m.sender === 'admin' ? '#c4b5fd' : '#e5e7eb';
      return `
        <div style="padding: 10px 12px; margin-bottom: 8px; border-radius: 8px; background: ${bg}; border: 1px solid ${border};">
          <div style="font-size: 12px; color: #4b5563; margin-bottom: 4px;">
            <strong>${who}</strong>${when ? ` • ${when}` : ''}
          </div>
          <div style="white-space: pre-wrap; color: #111827; font-size: 14px;">${escapeHtml(m.message)}</div>
        </div>
      `;
    })
    .join('');

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; line-height: 1.6; color: #111827; max-width: 640px;">
      <p style="margin: 0 0 12px;">Hi ${escapeHtml(recipientName)},</p>
      <p style="margin: 0 0 12px;">You received a new reply from <strong>Hayat Ali</strong>:</p>
      <div style="padding: 14px 16px; border-radius: 10px; background: #f5f3ff; border: 1px solid #8b5cf6; margin-bottom: 20px; white-space: pre-wrap; font-size: 15px;">
        ${escapeHtml(replyMessage)}
      </div>
      ${
        contextHtml
          ? `
        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e5e7eb;">
          <p style="margin: 0 0 10px; font-size: 13px; font-weight: 600; color: #6b7280; text-transform: uppercase; letter-spacing: 0.04em;">
            Conversation Context
          </p>
          ${contextHtml}
        </div>
      `
          : ''
      }
      ${
        siteUrl
          ? `<p style="margin: 18px 0 0; font-size: 13px;"><a href="${escapeHtml(siteUrl)}/chat" style="color: #7c3aed;">Open Private Chat</a></p>`
          : ''
      }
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
