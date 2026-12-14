import { test, expect, request } from '@playwright/test';

//positive case
test("GET single post", async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
})

//negative case

test("GET single negative post", async({request}) => {
    const negativeResponse = await request.get("https://jsonplaceholder.typicode.com/posts/999");
    expect(negativeResponse.status()).toBe(404);
})