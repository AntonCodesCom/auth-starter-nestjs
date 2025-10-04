import { envdef, EnvDefItem } from 'envdef';

/**
 * env mode
 */
function mode() {
  return {
    isDev: process.env.NODE_ENV === 'development',
    isProd: process.env.NODE_ENV === 'production',
  };
}

// env defs
const defs = [
  {
    name: 'AUTH_USERNAME',
  },
  {
    name: 'AUTH_PASSWORD',
  },
  {
    name: 'JWT_SECRET',
    nonProdDefault: '__INSECURE__jwt_secret_dev',
  },
  {
    name: 'PORT',
    default: '3000',
  },
] as const satisfies EnvDefItem[];

/**
 * env
 */
export default function env() {
  const { AUTH_PASSWORD, AUTH_USERNAME, JWT_SECRET, PORT } = envdef(defs);
  return {
    username: AUTH_USERNAME,
    password: AUTH_PASSWORD,
    jwtSecret: JWT_SECRET,
    port: PORT,
  };
}
