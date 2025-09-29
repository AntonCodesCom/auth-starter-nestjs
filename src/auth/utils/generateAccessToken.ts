import { sign } from 'jsonwebtoken';

export default function authGenerateAccessToken(secret: string): string {
  const username = process.env.USERNAME ?? '[ERROR]';
  return sign({ sub: username }, secret, {
    expiresIn: '13h',
  });
}
