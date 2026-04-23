// utils/crypto.ts
// Crypto helpers for Sign In with Apple nonce flow.
// Requires 'react-native-get-random-values' to be imported in index.js FIRST.

import {sha256} from 'js-sha256';

export function randomNonce(length = 32): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

export function hashNonce(nonce: string): string {
  return sha256(nonce);
}
