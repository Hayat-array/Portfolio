'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  CheckCircle2,
  LayoutDashboard,
  Mail,
  MessageCircleReply,
  Send,
  Trash2,
  Loader2,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import {
  deleteAdminChatConversation,
  markThreadAsReadByAdmin,
} from '@/app/actions';

function formatDate(value) {
  if (!value) return 'Unknown date';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unknown date';
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(date);
}

function ThreadReplyBox({ thread, onMessageAdded, onFeedback }) {
  const [message, setMessage] = useState('');
  const [deliveryMode, setDeliveryMode] = useState('both'); // 'both' | 'inbox' | 'email'
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim()) return;
    setSending(true);
    try {
      const res = await fetch('/api/admin/messages/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          threadId: thread.threadId,
          message: message.trim(),
          deliveryMode,
          userEmail: thread.email,
          userName: thread.name,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send reply');

      if (data.savedMessage) {
        onMessageAdded(thread.threadId, data.savedMessage);
      }
      setMessage('');

      if (deliveryMode === 'inbox') {
        onFeedback({ type: 'success', text: 'Reply saved to Inbox!' });
      } else if (data.emailSent) {
        onFeedback({
          type: 'success',
          text:
            deliveryMode === 'both'
              ? `Reply saved to Inbox & emailed to ${thread.email} with conversation context!`
              : `Email sent to ${thread.email} with conversation context!`,
        });
      } else {
        onFeedback({
          type: 'warning',
          text: data.savedInbox
            ? `Saved to Inbox. Email could not be sent automatically (${data.emailReason || 'SMTP not configured'}).`
            : `Email could not be sent automatically (${data.emailReason || 'SMTP not configured'}).`,
          mailtoUrl: data.mailtoUrl || '',
        });
      }
    } catch (err) {
      onFeedback({ type: 'error', text: err.message });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          Reply Delivery:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'both', label: 'Both Inbox & Email' },
            { id: 'inbox', label: 'Inbox Only' },
            { id: 'email', label: 'Email Only' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDeliveryMode(opt.id)}
              disabled={opt.id !== 'inbox' && !thread.email}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors border ${
                deliveryMode === opt.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-muted/50 text-muted-foreground border-border hover:text-foreground'
              } disabled:opacity-40`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <Textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
        placeholder="Type reply for this user... (Email automatically includes conversation context)"
        required
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button type="submit" size="sm" disabled={sending}>
          {sending ? (
            <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
          ) : deliveryMode === 'email' ? (
            <Mail className="h-4 w-4 mr-1.5" />
          ) : (
            <MessageCircleReply className="h-4 w-4 mr-1.5" />
          )}
          {sending
            ? 'Sending...'
            : deliveryMode === 'both'
              ? 'Send to Inbox & Email'
              : deliveryMode === 'email'
                ? 'Send Email'
                : 'Save to Inbox'}
        </Button>
        {!thread.email && (
          <span className="text-xs text-muted-foreground">
            No email on this thread — Inbox only.
          </span>
        )}
      </div>
    </form>
  );
}

export function AdminMessagesClient({ initialThreads = [], dbError = null }) {
  const [threads, setThreads] = useState(initialThreads);
  const [feedback, setFeedback] = useState(null);
  const [sharingMsgId, setSharingMsgId] = useState('');

  const unreadCount = threads.reduce((acc, t) => acc + (t.unreadForAdmin || 0), 0);

  function handleMessageAdded(threadId, newMsg) {
    setThreads((prev) =>
      prev.map((t) =>
        t.threadId === threadId
          ? {
              ...t,
              unreadForAdmin: 0,
              lastMessageAt: newMsg.createdAt,
              messages: [...t.messages, newMsg],
            }
          : t
      )
    );
  }

  async function shareExistingMessageViaEmail(thread, msg) {
    if (!thread.email) {
      setFeedback({ type: 'error', text: 'User email is missing for this thread.' });
      return;
    }
    setSharingMsgId(msg._id);
    try {
      const res = await fetch('/api/admin/messages/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          threadId: thread.threadId,
          message: msg.message,
          deliveryMode: 'email',
          shareExistingOnly: true,
          userEmail: thread.email,
          userName: thread.name,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to share via email');

      if (data.emailSent) {
        setFeedback({
          type: 'success',
          text: `Shared "${msg.message.slice(0, 30)}..." via email to ${thread.email} with full conversation context!`,
        });
      } else {
        setFeedback({
          type: 'warning',
          text: `Email could not be sent (${data.emailReason || 'check SMTP logs'}). Use the button to open your email app with full context:`,
          mailtoUrl: data.mailtoUrl || '',
        });
      }
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSharingMsgId('');
    }
  }

  return (
    <main className="min-h-screen bg-background py-10">
      <div className="container mx-auto px-4 max-w-5xl space-y-6">
        <Card className="border-primary/20">
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Bell className="h-6 w-6 text-primary" />
                Admin Inbox
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href="/admin/dashboard">
                    <LayoutDashboard className="h-4 w-4 mr-1.5" />
                    Admin Studio
                  </Link>
                </Button>
                <form action="/api/admin/logout" method="post">
                  <Button type="submit" variant="outline" size="sm">
                    Logout
                  </Button>
                </form>
              </div>
            </div>
            <CardDescription>
              Reply to users in their private inbox, via email with saved conversation context, or both.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {dbError ? (
              <div className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Database connection error</p>
                  <p className="text-xs opacity-90 mt-0.5">{dbError}</p>
                </div>
              </div>
            ) : unreadCount > 0 ? (
              <div className="rounded-md border border-primary/30 bg-primary/10 px-4 py-3 text-sm">
                You have <span className="font-semibold">{unreadCount}</span> unread message{unreadCount > 1 ? 's' : ''}.
              </div>
            ) : (
              <div className="rounded-md border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm">
                No unread messages right now.
              </div>
            )}

            {feedback && (
              <div
                className={`rounded-md border px-4 py-3 text-sm flex flex-wrap items-center justify-between gap-2 ${
                  feedback.type === 'error'
                    ? 'border-destructive/40 bg-destructive/10 text-destructive'
                    : feedback.type === 'warning'
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                      : 'border-green-500/40 bg-green-500/10 text-green-700 dark:text-green-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  {feedback.type === 'error' ? (
                    <AlertCircle className="h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  )}
                  {feedback.text}
                </span>
                {feedback.mailtoUrl && (
                  <Button size="sm" variant="outline" asChild>
                    <a href={feedback.mailtoUrl}>
                      <Send className="h-3.5 w-3.5 mr-1.5" />
                      Open Email App with Context
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {dbError ? (
          <Card>
            <CardHeader>
              <CardTitle>Messages unavailable</CardTitle>
              <CardDescription>
                Admin Inbox could not reach MongoDB Atlas right now. Fix the connection above and refresh this page.
              </CardDescription>
            </CardHeader>
          </Card>
        ) : threads.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No messages yet</CardTitle>
              <CardDescription>
                Users can send messages from Contact section or /chat.
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <div className="space-y-4">
            {threads.map((thread) => (
              <Card key={thread.threadId}>
                <CardHeader className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg">{thread.name || 'Visitor'}</CardTitle>
                      <CardDescription>{thread.email || 'No email provided'}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={thread.unreadForAdmin > 0 ? 'default' : 'secondary'}>
                        {thread.unreadForAdmin > 0
                          ? `${thread.unreadForAdmin} Unread`
                          : 'Read'}
                      </Badge>
                      <Badge variant="outline">
                        Thread: {thread.threadId.slice(0, 8)}...
                      </Badge>
                    </div>
                  </div>
                  <CardDescription>
                    Last message: {formatDate(thread.lastMessageAt)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                    {thread.messages.map((msg) => (
                      <div
                        key={msg._id}
                        className={`rounded-md border p-3 text-sm whitespace-pre-wrap ${
                          msg.sender === 'admin'
                            ? 'bg-primary/10 border-primary/30'
                            : 'bg-muted/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="font-medium">
                            {msg.sender === 'admin' ? 'Admin' : 'User'}
                          </p>
                          {msg.sender === 'admin' && thread.email && (
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              className="h-7 px-2 text-xs"
                              disabled={sharingMsgId === msg._id}
                              onClick={() => shareExistingMessageViaEmail(thread, msg)}
                            >
                              {sharingMsgId === msg._id ? (
                                <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                              ) : (
                                <Mail className="h-3 w-3 mr-1" />
                              )}
                              Share via Email
                            </Button>
                          )}
                        </div>
                        <p>{msg.message}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {formatDate(msg.createdAt)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {thread.unreadForAdmin > 0 && (
                      <form action={markThreadAsReadByAdmin.bind(null, thread.threadId)}>
                        <Button type="submit" variant="secondary" size="sm">
                          <CheckCircle2 className="h-4 w-4 mr-1" />
                          Mark Thread Read
                        </Button>
                      </form>
                    )}
                    <form action={deleteAdminChatConversation.bind(null, thread.threadId)}>
                      <Button type="submit" variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete Thread
                      </Button>
                    </form>
                  </div>

                  <ThreadReplyBox
                    thread={thread}
                    onMessageAdded={handleMessageAdded}
                    onFeedback={setFeedback}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      {feedback && (
        <div
          className={`fixed bottom-5 right-5 z-50 max-w-md rounded-xl border px-4 py-3 text-xs shadow-2xl backdrop-blur-md flex flex-wrap items-center justify-between gap-2 ${
            feedback.type === 'error'
              ? 'border-destructive/50 bg-card/95 text-destructive'
              : feedback.type === 'warning'
                ? 'border-amber-500/50 bg-card/95 text-amber-700 dark:text-amber-300'
                : 'border-emerald-500/50 bg-card/95 text-emerald-700 dark:text-emerald-300'
          }`}
        >
          <span className="flex items-center gap-2">
            {feedback.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-[11px] font-semibold opacity-70 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}
    </main>
  );
}
