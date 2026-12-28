import { test, expect } from '@playwright/test';
import { createUser, deleteUser, newUser, readBody } from '../../utils/api';

test.describe('Account API', () => {
  test('an account can be created, verified and deleted', async ({ request }) => {
    const user = newUser();
    const credentials = { email: user.email, password: user.password };

    expect(await createUser(request, user)).toMatchObject({
      responseCode: 201,
      message: 'User created!',
    });

    const login = await readBody(await request.post('/api/verifyLogin', { form: credentials }));
    expect(login).toMatchObject({ responseCode: 200, message: 'User exists!' });

    expect(await deleteUser(request, user)).toMatchObject({
      responseCode: 200,
      message: 'Account deleted!',
    });

    // Prove the delete really happened, not just that the API said so.
    const after = await readBody(await request.post('/api/verifyLogin', { form: credentials }));
    expect(after.responseCode).toBe(404);
  });

  test('login without an email is a bad request', async ({ request }) => {
    const body = await readBody(
      await request.post('/api/verifyLogin', { form: { password: 'anything' } }),
    );
    expect(body.responseCode).toBe(400);
  });

  test('login with an unknown user is rejected', async ({ request }) => {
    const { email, password } = newUser();
    const body = await readBody(
      await request.post('/api/verifyLogin', { form: { email, password } }),
    );
    expect(body).toMatchObject({ responseCode: 404, message: 'User not found!' });
  });
});
