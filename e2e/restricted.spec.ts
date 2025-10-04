import request from 'supertest';
import { describe, test } from 'vitest';
import { faker } from '@faker-js/faker';
import authGenerateAccessToken from 'src/auth/utils/generateAccessToken';
import e2eInitNestApp from './utils/initNestApp';
import env from 'src/env';

/**
 * e2e module suite
 */
describe('Restricted', () => {
  /**
   * e2e endpoint suite
   */
  describe('GET /restricted', () => {
    /**
     * e2e
     */
    test('happy path', async () => {
      const app = await e2eInitNestApp();
      const { JWT_SECRET } = env();
      const accessToken = authGenerateAccessToken(JWT_SECRET);
      return request(app.getHttpServer())
        .get('/restricted')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);
    });

    /**
     * e2e
     */
    test('invalid access token', async () => {
      const app = await e2eInitNestApp();
      const invalidAccessToken = `invalid.access.token.${faker.string.alphanumeric(5)}`;
      return request(app.getHttpServer())
        .get('/restricted')
        .set('Authorization', `Bearer ${invalidAccessToken}`)
        .expect(401);
    });
  });
});
