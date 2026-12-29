import { test, expect } from '@playwright/test';

let token;
let bookingId;

const bookingData = {
  firstname: 'Nikhil',
  lastname: 'Machkuri',
  totalprice: 500,
  depositpaid: true,
  bookingdates: { checkin: '2026-01-01', checkout: '2026-01-05' },
  additionalneeds: 'Breakfast',
};

test.describe.serial('Booking CRUD', () => {
  test.beforeAll(async ({ request }) => {
    const res = await request.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });
    expect(res.status()).toBe(200);
    token = (await res.json()).token;
  });

  test('POST create booking', async ({ request }) => {
    const res = await request.post('/booking', { data: bookingData });
    expect(res.status()).toBe(200);
    const body = await res.json();
    bookingId = body.bookingid;
    expect(body.booking.firstname).toBe('Nikhil');
  });

  test('GET all booking ids', async ({ request }) => {
    const res = await request.get('/booking');
    expect(res.status()).toBe(200);
    const list = await res.json();
    expect(list.length).toBeGreaterThan(0);
  });

  test('GET one booking', async ({ request }) => {
    const res = await request.get(`/booking/${bookingId}`);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject({ firstname: 'Nikhil', lastname: 'Machkuri' });
  });

  test('PUT update booking', async ({ request }) => {
    const res = await request.put(`/booking/${bookingId}`, {
      data: { ...bookingData, firstname: 'Nikhil Updated' },
      headers: { Cookie: `token=${token}` },
    });
    expect(res.status()).toBe(200);
    expect((await res.json()).firstname).toBe('Nikhil Updated');
  });

  test('DELETE booking', async ({ request }) => {
    const res = await request.delete(`/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(res.status()).toBe(201);

    const check = await request.get(`/booking/${bookingId}`);
    expect(check.status()).toBe(404);
  });
});