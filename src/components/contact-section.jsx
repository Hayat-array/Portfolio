'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { Check, Copy, Mail, MessageCircle, Send, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from './ui/textarea';
import { Section } from './section';
import { useToast } from '@/hooks/use-toast';
import { DEFAULT_CONTACT } from '@/lib/default-data';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export function ContactSection({ contact = {} }) {
  const [isPending, startTransition] = useTransition();
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const email = contact.email || DEFAULT_CONTACT.email;

  const form = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  const onSubmit = (values) => {
    startTransition(async () => {
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
        const result = await response.json();
        if (result?.success) {
          toast({ title: 'Message sent', description: 'Thanks for reaching out. I’ll get back to you soon.' });
          form.reset();
          return;
        }
        toast({ title: 'Could not send message', description: result?.error || 'Please try again.', variant: 'destructive' });
      } catch {
        toast({ title: 'Could not send message', description: 'Please try again or use email.', variant: 'destructive' });
      }
    });
  };

  async function copyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast({ title: 'Email address', description: email });
    }
  }

  return (
    <Section id="contact" className="scroll-mt-24">
      <div className="mx-auto grid max-w-[1050px] gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
          <h2 className="font-headline text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Let’s talk about what you’re building.</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">For early-career opportunities, project conversations or engineering questions, send me a note. I’ll reply by email.</p>

          {email && (
            <div className="mt-6 inline-flex max-w-full items-center gap-3 self-start rounded-xl border border-border bg-card px-3.5 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Mail className="h-4 w-4" /></span>
              <div className="min-w-0">
                <span className="block text-[9px] font-semibold uppercase tracking-[0.13em] text-muted-foreground">Email</span>
                <a href={`mailto:${email}`} className="mt-0.5 block truncate text-xs font-medium text-foreground hover:text-primary">{email}</a>
              </div>
              <Button type="button" variant="ghost" size="icon" onClick={copyEmail} aria-label={copied ? 'Email address copied' : 'Copy email address'} className="h-8 w-8 shrink-0 text-muted-foreground hover:text-primary">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          )}
          {!contact.hideChat && (
            <Link href="/chat" className="mt-4 inline-flex items-center gap-2 self-start text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"><MessageCircle className="h-4 w-4" />Open private chat</Link>
          )}
        </div>

        <Card className="rounded-2xl border-border bg-card shadow-[0_18px_50px_-40px_rgba(20,23,42,0.45)]">
          <CardContent className="p-5 sm:p-7">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl><Input autoComplete="name" placeholder="Your name" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl><Input type="email" autoComplete="email" placeholder="you@example.com" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl><Textarea placeholder="Tell me a little about it" rows={5} className="resize-y" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button type="submit" disabled={isPending} className="button-primary min-h-11 rounded-xl px-5 text-white">
                    {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</> : <>Send message <Send className="ml-2 h-4 w-4" /></>}
                  </Button>
                  <span className="text-[10px] text-muted-foreground">Your message goes through the existing contact service.</span>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
