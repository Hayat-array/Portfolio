import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'crypto';

const PREFIX = 'enc:v1:';
const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;

function getEncryptionKey() {
  const secret = process.env.CHAT_ENCRYPTION_KEY || process.env.ADMIN_SESSION_TOKEN || '';
  if (!secret) return null;
  return createHash('sha256').update(secret).digest();
}

export function isEncryptedValue(value) {
  return typeof value === 'string' && value.startsWith(PREFIX);
}

/**
 * Encrypts plaintext using AES-256-GCM with a random 12-byte IV.
 * Envelope: enc:v1:<iv_b64>:<authTag_b64>:<ciphertext_b64>
 */
export function encryptChatText(plaintext) {
  const text = String(plaintext ?? '');
  if (!text) return '';
  if (isEncryptedValue(text)) return text;

  const key = getEncryptionKey();
  if (!key) {
    throw new Error('CHAT_ENCRYPTION_KEY (or ADMIN_SESSION_TOKEN) is required for chat encryption.');
  }

  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();

  return `${PREFIX}${iv.toString('base64')}:${tag.toString('base64')}:${encrypted.toString('base64')}`;
}

/**
 * Decrypts AES-256-GCM envelopes. Legacy unencrypted strings pass through
 * unchanged so existing messages remain readable.
 */
export function decryptChatText(value) {
  const text = String(value ?? '');
  if (!text || !isEncryptedValue(text)) return text;

  const key = getEncryptionKey();
  if (!key) return '[Encrypted message — key unavailable]';

  try {
    const parts = text.slice(PREFIX.length).split(':');
    if (parts.length !== 3) return '[Encrypted message — invalid format]';

    const [ivB64, tagB64, dataB64] = parts;
    const iv = Buffer.from(ivB64, 'base64');
    const tag = Buffer.from(tagB64, 'base64');
    const encrypted = Buffer.from(dataB64, 'base64');

    const decipher = createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
    return decrypted.toString('utf8');
  } catch {
    return '[Encrypted message — key mismatch]';
  }
}
