import { describe, test } from 'vitest';
import e2eInitNestApp from './utils/initNestApp';
import { faker } from '@faker-js/faker';
import request from 'supertest';
import authGenerateAccessToken from 'src/auth/utils/generateAccessToken';
import env from 'src/env';

describe('POST /auth/verify', () => {
  test('valid access token', async () => {
    const app = await e2eInitNestApp();
    const { JWT_SECRET } = env();
    const accessToken = authGenerateAccessToken(JWT_SECRET);
    return await request(app.getHttpServer())
      .post('/auth/verify')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(204);
  });

  test('invalid access token', async () => {
    const app = await e2eInitNestApp();
    const invalidAccessToken = `invalid.access.token.${faker.string.alphanumeric(5)}`;
    return request(app.getHttpServer())
      .post('/auth/verify')
      .set('Authorization', `Bearer ${invalidAccessToken}`)
      .expect(401);
  });
});
