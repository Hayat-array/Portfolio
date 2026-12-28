'use client';

import { useState, useRef } from 'react';
import {
    Coffee,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ShieldCheck,
    QrCode,
    Copy,
    Check,
    Smartphone,
    CreditCard,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Section } from './section';

const PRESET_AMOUNTS = [50, 100, 200, 500];

let razorpayScriptPromise = null;

function loadRazorpayScript() {
    if (typeof window === 'undefined') return Promise.resolve(false);
    if (window.Razorpay) return Promise.resolve(true);
    if (razorpayScriptPromise) return razorpayScriptPromise;

    razorpayScriptPromise = new Promise((resolve) => {
        const existing = document.getElementById('razorpay-checkout-js');
        if (existing) {
            existing.addEventListener('load', () => resolve(Boolean(window.Razorpay)), { once: true });
            existing.addEventListener(
                'error',
                () => {
                    razorpayScriptPromise = null;
                    resolve(false);
                },
                { once: true }
            );
            return;
        }

        const script = document.createElement('script');
        script.id = 'razorpay-checkout-js';
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        script.onload = () => resolve(Boolean(window.Razorpay));
        script.onerror = () => {
            razorpayScriptPromise = null;
            resolve(false);
        };
        document.body.appendChild(script);
    });

    return razorpayScriptPromise;
}

export function BuyCoffee({ upiId = '', enableRazorpay = false }) {
  const [amount, setAmount] = useState(50);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [method, setMethod] = useState(upiId || !enableRazorpay ? 'upi' : 'razorpay'); // 'upi' | 'razorpay'
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const inFlightRef = useRef(false);

    const safeAmount = Math.min(Math.max(Math.round(Number(amount) || 50), 10), 50000);
    const upiUri = upiId
        ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent('Hayat Ali')}&am=${safeAmount}&cu=INR&tn=${encodeURIComponent(note.trim() || 'Buy me a coffee')}`
        : '';
    const qrUrl = upiUri
        ? `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(upiUri)}`
        : '';

    async function handleCopyUpi() {
        if (!upiId) return;
        try {
            await navigator.clipboard.writeText(upiId);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // ignore clipboard errors
        }
    }

    async function handlePay() {
        if (inFlightRef.current) return;
        const numericAmount = Math.round(Number(amount) || 0);
        if (numericAmount < 10 || numericAmount > 50000) {
            setStatus({ type: 'error', text: 'Please enter an amount between ₹10 and ₹50,000.' });
            return;
        }

        inFlightRef.current = true;
        setLoading(true);
        setStatus(null);

        try {
            const [scriptLoaded, orderRes] = await Promise.all([
                loadRazorpayScript(),
                fetch('/api/create-order', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        amount: numericAmount,
                        name: name.trim(),
                        note: note.trim(),
                    }),
                }),
            ]);

            if (!scriptLoaded) {
                throw new Error('Failed to load Razorpay Checkout. Please check your connection.');
            }

            const order = await orderRes.json();
            if (!orderRes.ok || !order?.id) {
                throw new Error(order?.error || 'Could not initialize payment order.');
            }

            const rzp = new window.Razorpay({
                key: order.keyId || process.env.NEXT_PUBLIC_RZP_KEY_ID,
                order_id: order.id,
                amount: order.amount,
                currency: order.currency || 'INR',
                name: 'Hayat Ali',
                description: 'Buy me a coffee ☕',
                theme: { color: '#7c3aed' },
                modal: {
                    ondismiss: () => {
                        inFlightRef.current = false;
                        setLoading(false);
                    },
                },
                handler: async (response) => {
                    try {
                        const verifyRes = await fetch('/api/verify', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                ...response,
                                amount: numericAmount,
                                name: name.trim(),
                                note: note.trim(),
                            }),
                        });
                        const verifyData = await verifyRes.json();
                        if (verifyRes.ok && verifyData?.ok) {
                            setStatus({
                                type: 'success',
                                text: `Thank you${name.trim() ? `, ${name.trim()}` : ''}! Your ₹${numericAmount} coffee support is verified.`,
                            });
                            setNote('');
                        } else {
                            setStatus({
                                type: 'error',
                                text: verifyData?.error || 'Payment verification failed.',
                            });
                        }
                    } catch {
                        setStatus({
                            type: 'error',
                            text: 'Network error while verifying payment.',
                        });
                    } finally {
                        inFlightRef.current = false;
                        setLoading(false);
                    }
                },
            });

            rzp.on('payment.failed', (resp) => {
                inFlightRef.current = false;
                setLoading(false);
                setStatus({
                    type: 'error',
                    text: resp?.error?.description || 'Payment failed. Please try again.',
                });
            });

            rzp.open();
        } catch (err) {
            inFlightRef.current = false;
            setLoading(false);
            setStatus({ type: 'error', text: err.message || 'Unable to start checkout.' });
        }
    }

  return (
    <Section id="support" className="py-8 fade-in-up sm:py-10">
      <div className="max-w-xl mx-auto px-4">
        <Card className="overflow-hidden rounded-2xl border-[#eadbbd] bg-card shadow-[0_24px_60px_-46px_rgba(122,84,27,0.38)] dark:border-amber-900/50">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#fff2d7] text-[#9a6217] dark:bg-amber-950/60 dark:text-amber-200">
              <Coffee className="h-6 w-6" />
            </div>
            <CardTitle className="font-headline text-2xl font-semibold tracking-[-0.03em]">Sponsor a 2 AM Commit</CardTitle>
            <CardDescription>
              Optional support for open-source experiments and future projects. Please contribute only if you want to.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Payment Method Switcher (only shown when Razorpay is enabled) */}
            {enableRazorpay && upiId && (
              <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-muted/60 border">
                <button
                  type="button"
                  onClick={() => setMethod('upi')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-semibold transition-all ${
                    method === 'upi'
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <QrCode className="h-3.5 w-3.5" />
                  Direct UPI / QR
                </button>
                <button
                  type="button"
                  onClick={() => setMethod('razorpay')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-semibold transition-all ${
                    method === 'razorpay'
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <CreditCard className="h-3.5 w-3.5" />
                  Razorpay (Cards/UPI)
                </button>
              </div>
            )}

                        {/* Preset Amount Pills */}
                        <div className="grid grid-cols-4 gap-2">
                            {PRESET_AMOUNTS.map((preset) => (
                                <Button
                                    key={preset}
                                    type="button"
                                    variant={Number(amount) === preset ? 'default' : 'outline'}
                                    onClick={() => setAmount(preset)}
                                    className="font-semibold"
                                >
                                    ₹{preset}
                                </Button>
                            ))}
                        </div>

                        {/* Custom Amount + Optional Name */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-muted-foreground">
                                    Custom Amount (₹10 – ₹50,000)
                                </label>
                                <Input
                                    type="number"
                                    min={10}
                                    max={50000}
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-muted-foreground">
                                    Your Name (Optional)
                                </label>
                                <Input
                                    type="text"
                                    maxLength={80}
                                    placeholder="e.g. Alex"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-medium text-muted-foreground">
                                Short Note (Optional)
                            </label>
                            <Input
                                type="text"
                                maxLength={200}
                                placeholder="Say something nice..."
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                            />
                        </div>

                        {method === 'upi' && upiId ? (
                            <div className="rounded-xl border border-primary/20 bg-muted/30 p-4 space-y-4 text-center">
                                <div className="mx-auto w-44 h-44 rounded-lg bg-white p-2 shadow-sm flex items-center justify-center">
                                    <img
                                        src={qrUrl}
                                        alt={`UPI QR Code for ₹${safeAmount}`}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Scan with <span className="font-medium text-foreground">GPay, PhonePe, Paytm, or BHIM</span> to pay{' '}
                                    <span className="font-semibold text-primary">₹{safeAmount}</span>
                                </p>

                                <div className="flex items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2 text-xs">
                                    <span className="font-mono font-medium truncate">{upiId}</span>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        className="h-7 px-2 shrink-0"
                                        onClick={handleCopyUpi}
                                    >
                                        {copied ? (
                                            <>
                                                <Check className="h-3.5 w-3.5 mr-1 text-green-500" />
                                                Copied
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="h-3.5 w-3.5 mr-1" />
                                                Copy UPI ID
                                            </>
                                        )}
                                    </Button>
                                </div>

                <Button
                  asChild
                  className="w-full animated-gradient text-primary-foreground font-semibold h-11"
                >
                  <a href={upiUri}>
                    <Smartphone className="mr-2 h-4 w-4" />
                    Pay ₹{safeAmount} via UPI App
                  </a>
                </Button>
              </div>
            ) : enableRazorpay ? (
              <Button
                type="button"
                onClick={handlePay}
                onMouseEnter={() => loadRazorpayScript()}
                disabled={loading}
                className="w-full animated-gradient text-primary-foreground font-semibold h-11"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Opening Checkout...
                  </>
                ) : (
                  <>
                    <Coffee className="mr-2 h-4 w-4" />
                    Support with ₹{safeAmount}
                  </>
                )}
              </Button>
            ) : (
              <p className="text-xs text-center text-muted-foreground py-2">
                                Direct UPI is not configured yet. Payment details can be added in Admin → Site content.
              </p>
            )}

                        {status && (
                            <div
                                className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm ${status.type === 'success'
                                    ? 'border-green-500/40 bg-green-500/10 text-green-700 dark:text-green-300'
                                    : 'border-destructive/40 bg-destructive/10 text-destructive'
                                    }`}
                            >
                                {status.type === 'success' ? (
                                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                                ) : (
                                    <AlertCircle className="h-4 w-4 shrink-0" />
                                )}
                                <span>{status.text}</span>
                            </div>
                        )}

                        <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground pt-1">
                            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                            {method === 'upi' && upiId
                                ? 'Direct UPI transfer using your preferred UPI app.'
                                : enableRazorpay
                                  ? 'Checkout is handled by Razorpay with server-side payment verification.'
                                  : 'Optional support will be available after payment details are configured.'}
                        </p>
                    </CardContent>
                </Card>
            </div>
        </Section>
    );
}

export default BuyCoffee;
