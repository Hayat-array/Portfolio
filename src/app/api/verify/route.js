import crypto from 'crypto';
import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function POST(request) {
  try {
    const keySecret = process.env.RZP_KEY_SECRET || '';
    if (!keySecret) {
      return NextResponse.json(
        { ok: false, error: 'Razorpay secret is not configured.' },
        { status: 500 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const orderId = String(body?.razorpay_order_id || '').trim();
    const paymentId = String(body?.razorpay_payment_id || '').trim();
    const signature = String(body?.razorpay_signature || '').trim();

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { ok: false, error: 'Missing Razorpay verification fields.' },
        { status: 400 }
      );
    }

    const expectedHex = crypto
      .createHmac('sha256', keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const expectedBuf = Buffer.from(expectedHex, 'hex');
    const actualBuf = Buffer.from(signature, 'hex');

    const ok =
      expectedBuf.length === actualBuf.length &&
      crypto.timingSafeEqual(expectedBuf, actualBuf);

    if (!ok) {
      return NextResponse.json(
        { ok: false, error: 'Invalid payment signature.' },
        { status: 400 }
      );
    }

    // Best-effort log of verified supporter in MongoDB
    try {
      const client = await Promise.race([
        clientPromise,
        new Promise((_, reject) => setTimeout(() => reject(new Error('DB timeout')), 1500)),
      ]);
      const db = client.db('portfolio');
      await db.collection('supporters').insertOne({
        orderId,
        paymentId,
        amount: Number(body?.amount) || null,
        name: String(body?.name || '').trim() || 'Anonymous Supporter',
        note: String(body?.note || '').trim(),
        verifiedAt: new Date().toISOString(),
      });
    } catch {
      // Non-blocking: payment is still verified even if DB logging times out
    }

    return NextResponse.json({ ok: true, paymentId, orderId });
  } catch (error) {
    console.error('Verify payment error:', error);
    return NextResponse.json(
      { ok: false, error: 'Payment verification failed.' },
      { status: 500 }
    );
  }
}
