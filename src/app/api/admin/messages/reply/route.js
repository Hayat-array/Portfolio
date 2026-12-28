import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { decryptChatText, encryptChatText } from '@/lib/chat-crypto';
import clientPromise from '@/lib/mongodb';
import { sendAdminReplyToUserEmail } from '@/lib/mailer';

export async function POST(request) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const threadId = String(body.threadId || '').trim();
    const message = String(body.message || '').trim();
    const deliveryMode = String(body.deliveryMode || 'both'); // 'inbox' | 'both' | 'email'
    const shareExistingOnly = Boolean(body.shareExistingOnly);

    if (!threadId || !message) {
      return NextResponse.json(
        { error: 'Thread ID and reply message are required.' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db('portfolio');

    // Fetch existing thread history for context & recipient info
    const historyDocs = await db
      .collection('chat_messages')
      .find({ threadId })
      .sort({ createdAt: 1 })
      .toArray();

    const userMsg =
      historyDocs.find((m) => m.sender === 'user' && m.email) ||
      historyDocs[historyDocs.length - 1] ||
      null;

    const toEmail = userMsg?.email || body.userEmail || '';
    const toName = userMsg?.name || body.userName || 'Visitor';

    const shouldSaveInbox = !shareExistingOnly && (deliveryMode === 'inbox' || deliveryMode === 'both');
    const shouldSendEmail = shareExistingOnly || deliveryMode === 'email' || deliveryMode === 'both';

    let savedMessage = null;
    if (shouldSaveInbox) {
      const now = new Date();
      const doc = {
        threadId,
        name: toName,
        email: toEmail,
        message: encryptChatText(message),
        sender: 'admin',
        isReadByAdmin: true,
        isReadByUser: false,
        createdAt: now,
      };
      const result = await db.collection('chat_messages').insertOne(doc);
      await db.collection('chat_messages').updateMany(
        { threadId, sender: 'user', isReadByAdmin: false },
        { $set: { isReadByAdmin: true } }
      );
      savedMessage = {
        _id: result.insertedId.toString(),
        sender: 'admin',
        message,
        name: toName,
        email: toEmail,
        createdAt: now.toISOString(),
      };
    }

    let emailResult = { success: false, skipped: true };
    if (shouldSendEmail) {
      const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://codewithhsquare.vercel.app').replace(/\/$/, '');
      const threadHistory = historyDocs.map((m) => ({
        sender: m.sender,
        message: decryptChatText(m.message),
        createdAt: m.createdAt ? new Date(m.createdAt).toISOString() : null,
      }));
      try {
        emailResult = await sendAdminReplyToUserEmail({
          toEmail,
          toName,
          replyMessage: message,
          threadHistory,
          siteUrl,
        });
      } catch (mailError) {
        console.error('Failed to send reply email:', mailError);
        emailResult = {
          success: false,
          skipped: false,
          reason: mailError.message || 'SMTP send failed.',
        };
      }
    }

    revalidatePath('/admin/messages');
    revalidatePath('/chat');

    // Build mailto fallback if SMTP is not configured or failed
    let mailtoUrl = '';
    if (shouldSendEmail && !emailResult.success && toEmail) {
      const contextLines = historyDocs
        .slice(-6)
        .map((m) => `${m.sender === 'admin' ? 'Hayat Ali' : toName}: ${decryptChatText(m.message)}`)
        .join('\n');
      const subject = encodeURIComponent(`Re: Your message on Hayat Ali's Portfolio`);
      const mailBody = encodeURIComponent(
        `Hi ${toName},\n\n${message}\n\n--- Conversation Context ---\n${contextLines}`
      );
      mailtoUrl = `mailto:${toEmail}?subject=${subject}&body=${mailBody}`;
    }

    return NextResponse.json({
      success: true,
      savedInbox: shouldSaveInbox,
      emailSent: Boolean(emailResult.success),
      emailReason: emailResult.reason || '',
      mailtoUrl,
      savedMessage,
    });
  } catch (error) {
    console.error('Admin reply API error:', error);
    return NextResponse.json(
      { error: error.message || 'Could not process reply.' },
      { status: 500 }
    );
  }
}
