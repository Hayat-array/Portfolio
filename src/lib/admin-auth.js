import { timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
import clientPromise from './mongodb';
import { hashPassword, isHashedPassword, verifyPassword } from './password-hash';

export const ADMIN_COOKIE_NAME = 'portfolio_admin_session';

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

function getSessionToken() {
  return process.env.ADMIN_SESSION_TOKEN || '';
}

export async function isValidAdminCredentials(username, password) {
  const expectedUsername = process.env.ADMIN_USERNAME || '';
  
  // Try to get password from DB first (if reset)
  let expectedPassword = process.env.ADMIN_PASSWORD || '';
  let fromDb = false;
  let dbRef = null;
  try {
    const client = await clientPromise;
    dbRef = client.db('portfolio');
    const dbSetting = await dbRef.collection('admin_settings').findOne({ key: 'admin_password' });
    if (dbSetting && dbSetting.value) {
      expectedPassword = dbSetting.value;
      fromDb = true;
    }
  } catch (error) {
    console.error('Error fetching admin password from DB:', error);
  }

  if (!expectedUsername || !expectedPassword) {
    return false;
  }

  const userOk = safeEqual(username, expectedUsername);
  const passOk = verifyPassword(password, expectedPassword);

  // Seamlessly migrate legacy plaintext DB password to salted scrypt hash on login
  if (userOk && passOk && fromDb && dbRef && !isHashedPassword(expectedPassword)) {
    try {
      await dbRef.collection('admin_settings').updateOne(
        { key: 'admin_password' },
        { $set: { value: hashPassword(password), updatedAt: new Date() } }
      );
    } catch (error) {
      console.error('Failed to migrate admin password to scrypt hash:', error);
    }
  }

  return userOk && passOk;
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const expectedToken = getSessionToken();
  const actualToken = cookieStore.get(ADMIN_COOKIE_NAME)?.value || '';

  if (!expectedToken) {
    return false;
  }

  return safeEqual(actualToken, expectedToken);
}

export async function setAdminSession() {
  const expectedToken = getSessionToken();

  if (!expectedToken) {
    throw new Error('ADMIN_SESSION_TOKEN is not configured.');
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, expectedToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}
