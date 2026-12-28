import { NextResponse } from 'next/server';
import { z } from 'zod';
import { resetChatPasswordWithOtp } from '@/lib/chat-user-auth';

export const runtime = 'nodejs';

const resetSchema = z.object({
  email: z.string().email().max(200).transform((value) => value.trim().toLowerCase()),
  otp: z.string().trim().length(6),
  newPassword: z.string().min(8, 'Password must be at least 8 characters.').max(128),
});

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = resetSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues.map((i) => i.message).join(', ');
      return NextResponse.json({ success: false, error: msg || 'Invalid input.' }, { status: 400 });
    }
    const result = await resetChatPasswordWithOtp(parsed.data);
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  } catch (error) {
    console.error('Chat reset password error:', error);
    return NextResponse.json({ success: false, error: 'Could not reset password right now.' }, { status: 500 });
  }
}
