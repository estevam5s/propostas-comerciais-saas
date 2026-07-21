import 'server-only';

import { createHash, randomBytes } from 'node:crypto';

export const CLI_PREFIX = 'pcli_';

export function generateCliToken() {
  const raw = CLI_PREFIX + randomBytes(24).toString('base64url');
  const hash = hashCliToken(raw);
  const prefix = raw.slice(0, 12); // pcli_ + 7 chars (para exibir mascarado)
  return { raw, hash, prefix };
}

export function hashCliToken(raw: string): string {
  return createHash('sha256').update(raw).digest('hex');
}
