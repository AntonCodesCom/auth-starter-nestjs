import dotenv from 'dotenv';
import path from 'node:path';

// dotenv config
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

/**
 * env
 */
export default function env() {
  const username = process.env.AUTH_USERNAME;
  if (!username) {
    throw new Error('AUTH_USERNAME environment variable is missing.');
  }
  const password = process.env.AUTH_PASSWORD;
  if (!password) {
    throw new Error('AUTH_PASSWORD environment variable is missing.');
  }
  return {
    username,
    password,
  };
}
