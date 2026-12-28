import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';

const PREFIX = 'scrypt:v1:';
const SALT_LENGTH = 16;
const KEY_LENGTH = 64;

export function isHashedPassword(value) {
  return typeof value === 'string' && value.startsWith(PREFIX);
}

/**
 * Hashes a plaintext password using scrypt with a random 16-byte salt.
 * Format: scrypt:v1:<salt_b64>:<derived_key_b64>
 */
export function hashPassword(password) {
  const raw = String(password ?? '');
  if (!raw) throw new Error('Password cannot be empty.');
  const salt = randomBytes(SALT_LENGTH);
  const derived = scryptSync(raw, salt, KEY_LENGTH);
  return `${PREFIX}${salt.toString('base64')}:${derived.toString('base64')}`;
}

/**
 * Constant-time password verification.
 * Supports scrypt:v1 hashes and legacy plaintext fallback values.
 */
export function verifyPassword(password, storedValue) {
  const raw = String(password ?? '');
  const stored = String(storedValue ?? '');
  if (!raw || !stored) return false;

  if (isHashedPassword(stored)) {
    try {
      const parts = stored.slice(PREFIX.length).split(':');
      if (parts.length !== 2) return false;
      const [saltB64, hashB64] = parts;
      const salt = Buffer.from(saltB64, 'base64');
      const expected = Buffer.from(hashB64, 'base64');
      const derived = scryptSync(raw, salt, expected.length);
      if (derived.length !== expected.length) return false;
      return timingSafeEqual(derived, expected);
    } catch {
      return false;
    }
  }

  // Backward-compatible constant-time comparison for legacy plaintext env/DB passwords
  const bufA = Buffer.from(raw, 'utf8');
  const bufB = Buffer.from(stored, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}
