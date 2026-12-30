import {test, expect} from '@playwright/test';
const URL = 'https://restful-booker.herokuapp.com';
const bookingData = {
    firstname: 'Nikhil',
    lastname: 'Machkuri',
    totalprice: 500,
    bookingdates:{checkin: '2025-01-01', checkout: '2025-12-30'},
};
test('put update booking', async ({request}) => {
//Prepare
const endpoint = '/booking/1';
const resp = await request.put(`${URL}${endpoint}`, {
    Data: bookingData,
});
expect (resp.status()).toBe(403);
expect(resp.statusText()).toBe('Forbidden');
});
//2
test('Get booking', async ({request}) => {
    const resp =await request.get(`${URL}/booking/999999999`);

expect (resp.status()).toBe(404);
expect(resp.statusText()).toBe('Not Found');
});
//3
test('post booking with firstname', async ({request}) => {
    // PREPARE
  const body = { firstname: 'Nikhil' };

  // SEND
  const resp = await request.post(`${baseUrl}/booking`, { data: body });

  // KNOWN DEFECT: a correct API returns 400. Restful-booker returns 500.
  expect(resp.status()).toBe(500);
  expect(await resp.text()).toBe('Internal Server Error');
});

