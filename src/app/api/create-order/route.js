import https from 'https';
import { NextResponse } from 'next/server';

function createRazorpayOrderHttps({ keyId, keySecret, payload }) {
  return new Promise((resolve, reject) => {
    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const bodyStr = JSON.stringify(payload);

    const req = https.request(
      'https://api.razorpay.com/v1/orders',
      {
        method: 'POST',
        family: 4, // Force IPv4 to avoid Windows NAT64/IPv6 UND_ERR_CONNECT_TIMEOUT
        timeout: 12000,
        headers: {
          Authorization: `Basic ${authHeader}`,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(bodyStr),
        },
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          try {
            const data = JSON.parse(raw || '{}');
            resolve({ status: res.statusCode || 500, data });
          } catch {
            resolve({
              status: res.statusCode || 502,
              data: { error: { description: 'Invalid JSON response from Razorpay.' } },
            });
          }
        });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error('Razorpay API request timed out.'));
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.write(bodyStr);
    req.end();
  });
}

export async function POST(request) {
  try {
    const keyId = process.env.RZP_KEY_ID || process.env.NEXT_PUBLIC_RZP_KEY_ID || '';
    const keySecret = process.env.RZP_KEY_SECRET || '';

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: 'Razorpay credentials are not configured on the server.' },
        { status: 500 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const rawAmount = Number(body?.amount);
    const amountInRupees = Math.min(
      Math.max(Number.isFinite(rawAmount) ? Math.round(rawAmount) : 50, 10),
      50000
    );

    const supporterName = String(body?.name || '').trim().slice(0, 80);
    const supporterNote = String(body?.note || '').trim().slice(0, 200);

    const { status, data: order } = await createRazorpayOrderHttps({
      keyId,
      keySecret,
      payload: {
        amount: amountInRupees * 100, // paise
        currency: 'INR',
        receipt: `coffee_${Date.now()}`,
        notes: {
          purpose: 'Buy me a coffee',
          ...(supporterName ? { supporter_name: supporterName } : {}),
          ...(supporterNote ? { supporter_note: supporterNote } : {}),
        },
      },
    });

    if (status < 200 || status >= 300 || !order?.id) {
      console.error('Razorpay order creation failed:', order);
      return NextResponse.json(
        { error: order?.error?.description || 'Failed to create payment order.' },
        { status: status || 502 }
      );
    }

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
    });
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: error?.message || 'Unexpected error creating payment order.' },
      { status: 500 }
    );
  }
}
