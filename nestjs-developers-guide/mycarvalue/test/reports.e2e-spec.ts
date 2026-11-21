import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module.js';
import { App } from 'supertest/types.js';

describe('Reports (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('creates a report for the signed-in user and serializes userId', async () => {
    const signup = await request(app.getHttpServer())
      .post('/auth/signup')
      .send({
        email: `report-${Date.now()}@example.com`,
        password: 'course-test-password',
      })
      .expect(201);
    const cookie = signup.headers['set-cookie'];

    if (!cookie) {
      throw new Error('Signup did not return an authentication cookie');
    }

    const { body } = await request(app.getHttpServer())
      .post('/reports')
      .set('Cookie', cookie)
      .send({
        make: 'toyota',
        model: 'corolla',
        year: 1998,
        mileage: 100000,
        lng: 0,
        lat: 0,
        price: 500000,
      })
      .expect(201);

    expect(body.userId).toBe(signup.body.id);
    expect(body.make).toBe('toyota');
  });

  afterEach(async () => {
    await app.close();
  });
});
