import { NextResponse } from 'next/server';
import { z } from 'zod';
import { changeChatPassword } from '@/lib/chat-user-auth';

export const runtime = 'nodejs';

const changeSchema = z.object({
  currentPassword: z.string().max(128).optional().default(''),
  newPassword: z.string().min(8, 'New password must be at least 8 characters.').max(128),
});

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = changeSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues.map((i) => i.message).join(', ');
      return NextResponse.json({ success: false, error: msg || 'Invalid input.' }, { status: 400 });
    }
    const result = await changeChatPassword(parsed.data);
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  } catch (error) {
    console.error('Chat change password error:', error);
    return NextResponse.json({ success: false, error: 'Could not change password right now.' }, { status: 500 });
  }
}
