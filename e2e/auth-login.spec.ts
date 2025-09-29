import request from 'supertest';
// import { EnvService } from '../src/env/env.service';
import { describe, expect, test } from 'vitest';
import e2eInitNestApp from './utils/initNestApp';
import { faker } from '@faker-js/faker';
import env from 'src/env';

const { username, password } = env();

/**
 * e2e suite
 */
describe('POST /auth/login', () => {
  /**
   * e2e
   */
  test('happy path', async () => {
    const app = await e2eInitNestApp();
    // const { username, password } = app.get(EnvService);
    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        username,
        password,
      });
    expect(response.statusCode).toBe(200);
    const accessToken = (response.body as { accessToken: string }).accessToken;
    expect(accessToken).toBeDefined();
    // make a control request to a restricted endpoint
    const controlResponse = await request(app.getHttpServer())
      .get('/project')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(controlResponse.statusCode).toBe(200);
  });

  /**
   * e2e
   */
  test('incorrect username', async () => {
    const app = await e2eInitNestApp();
    // const { password } = app.get(EnvService);
    const incorrectUsername = `incorrect-username-${faker.string.alphanumeric(5)}`;
    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        username: incorrectUsername,
        password,
      });
    expect(response.statusCode).toBe(401);
  });

  /**
   * e2e
   */
  test('incorrect password', async () => {
    const app = await e2eInitNestApp();
    // const { username } = app.get(EnvService);
    const incorrectPassword = `IncorrectPassword123#${faker.string.sample(4)}`;
    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        username,
        password: incorrectPassword,
      });
    expect(response.statusCode).toBe(401);
  });
});
