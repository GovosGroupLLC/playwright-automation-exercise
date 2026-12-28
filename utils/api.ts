import { APIRequestContext, APIResponse, expect } from '@playwright/test';

/**
 * This API always answers HTTP 200, even for errors.
 * The real result is `responseCode` inside the body, so tests must check that.
 */
export async function readBody(response: APIResponse) {
  expect(response.status()).toBe(200);
  // Parse the text ourselves so the test does not depend on the content-type header.
  return JSON.parse(await response.text());
}

export type User = { name: string; email: string; password: string };

/** Unique per call, so parallel tests never share an account. */
export function newUser(): User {
  const id = `${Date.now()}${Math.floor(Math.random() * 10_000)}`;
  return { name: 'QA Tester', email: `qa.${id}@example.com`, password: 'Test1234!' };
}

export async function createUser(request: APIRequestContext, user: User) {
  const response = await request.post('/api/createAccount', {
    form: {
      ...user,
      title: 'Mr',
      birth_date: '1',
      birth_month: '1',
      birth_year: '1990',
      firstname: 'QA',
      lastname: 'Tester',
      company: 'Test Co',
      address1: '1 Test Street',
      address2: '',
      country: 'United States',
      zipcode: '10001',
      state: 'New York',
      city: 'New York',
      mobile_number: '5550100',
    },
  });
  return readBody(response);
}

export async function deleteUser(request: APIRequestContext, user: User) {
  const response = await request.delete('/api/deleteAccount', {
    form: { email: user.email, password: user.password },
  });
  return readBody(response);
}
