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
  const port = process.env.PORT ?? 3000;
  return {
    username,
    password,
    jwtSecret,
    port,
  };
}
