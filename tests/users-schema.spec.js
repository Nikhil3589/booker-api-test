import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { userSchema } from '../schemas/user.schema.js';

const ajv = new Ajv();

test('GET user matches schema', async ({ request }) => {
  // PREPARE
  const endpoint = '/users/1';

  // SEND
  const res = await request.get(endpoint);

  // READ
  const body = await res.json();
  console.log('RESPONSE:', JSON.stringify(body, null, 2));

  // ASSERT
  expect(res.status()).toBe(200);
  expect(body.id).toBe(1);
  const isValid = ajv.validate(userSchema, body);
  console.log('SCHEMA ERRORS:', ajv.errors);
  expect(isValid, JSON.stringify(ajv.errors)).toBe(true);
});