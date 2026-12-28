import { NextResponse } from 'next/server';
import { z } from 'zod';
import { loginChatWithPassword } from '@/lib/chat-user-auth';

export const runtime = 'nodejs';

const loginSchema = z.object({
  email: z.string().email().max(200).transform((value) => value.trim().toLowerCase()),
  password: z.string().min(1).max(128),
});

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: 'Valid email and password are required.' }, { status: 400 });
    }
    const result = await loginChatWithPassword(parsed.data);
    return NextResponse.json(result, { status: result.success ? 200 : 401 });
  } catch (error) {
    console.error('Chat password login error:', error);
    return NextResponse.json({ success: false, error: 'Could not login right now.' }, { status: 500 });
  }
}
