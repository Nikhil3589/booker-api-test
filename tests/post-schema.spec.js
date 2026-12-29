import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { postSchema } from '../schemas/post.schema.js';

const ajv = new Ajv();

test('GET post matches schema', async ({ request }) => {
  // PREPARE
  const endpoint = '/posts/1';

  // SEND
  const res = await request.get(endpoint);

  // READ
  const body = await res.json();
  console.log('RESPONSE:', JSON.stringify(body, null, 2));

  // ASSERT
  expect(res.status()).toBe(200);
  const isValid = ajv.validate(postSchema, body);
  console.log('SCHEMA ERRORS:', ajv.errors);
  expect(isValid, JSON.stringify(ajv.errors)).toBe(true);
});