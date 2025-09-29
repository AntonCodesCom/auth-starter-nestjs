import dotenv from 'dotenv';
import path from 'node:path';

// dotenv config
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

/**
 * env mode
 */
function mode() {
  return {
    isDev: process.env.NODE_ENV === 'development',
    isProd: process.env.NODE_ENV === 'production',
  };
}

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
  const { isProd } = mode();
  let jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    if (isProd) {
      throw new Error('JWT_SECRET environment variable is missing.');
    }
    jwtSecret = '__INSECURE__jwt_secret_dev';
  }
  return {
    username,
    password,
    jwtSecret,
  };
}
