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
 *
 * must be implemented as a function containing the `envdef` parser because
 * we must wait when `ConfigModule` initializes (with its `dotenv`)
 */
export default function env() {
  const { AUTH_PASSWORD, AUTH_USERNAME, JWT_SECRET, PORT } = envdef(defs);
  return {
    AUTH_USERNAME,
    AUTH_PASSWORD,
    jwtSecret: JWT_SECRET,
    PORT,
  };
}
