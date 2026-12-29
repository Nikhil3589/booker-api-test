import { test, expect } from '@playwright/test';
test('Post and get request', async ({request}) => {
    const postEndpoint = '/posts'; //PREPARE
    const res = await request.post 
    (postEndpoint, {data: {title: 'foo', body: 'bar', userId: 1}});//SEND
    const postBody = await res.json();
    expect(res.status()).toBe(201);
   expect(postBody).toHaveProperty('id', 101);
    const getEndpoint = '/posts/1';
    const getRes = await request.get(getEndpoint);
    const getBody = await getRes.json(); // READ
    expect(getRes.status()). toBe(200);
    expect(getBody).toHaveProperty('id',1);
    expect(getBody).toHaveProperty('title','sunt aut facere repellat provident occaecati excepturi optio reprehenderit');

});
