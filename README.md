# Playwright tests for Automation Exercise

[![Playwright tests](https://github.com/GovosGroupLLC/playwright-automation-exercise/actions/workflows/playwright.yml/badge.svg)](https://github.com/GovosGroupLLC/playwright-automation-exercise/actions/workflows/playwright.yml)

A sample project by GOVOS GROUP.

UI and API tests for [automationexercise.com](https://automationexercise.com), a practice online shop. Written in TypeScript with Playwright.

## Run it

Needs Node 20 or newer.

```bash
npm install
npx playwright install chromium
npm test
```

| Command | What it does |
|---|---|
| `npm run test:ui` | Browser tests only |
| `npm run test:api` | API tests only |
| `npm run report` | Opens the last HTML report |
| `npx playwright test --ui` | Watch tests run step by step |

## What is covered

| Area | Tests |
|---|---|
| Login | Log in and out, wrong password |
| Products | Page matches the API, search |
| Cart | Add two products, quantity and total, remove |
| Products API | Product data, wrong method, search, missing search term |
| Account API | Create, verify and delete an account, missing email, unknown user |

## Design choices

- **Check the body, not just the status.** This API returns HTTP 200 even for errors. The real result is `responseCode` in the body.
- **Each test owns its data.** Login tests create an account through the API and delete it afterwards, so tests can run in parallel.
- **No sleeps.** Product cards slide an overlay over the "Add to cart" button on hover. The page object hovers, then lets Playwright wait for the button to stop moving.
- **Ads are blocked.** They can cover buttons and cause random failures.
- **Retries only in CI.** A flaky test should fail locally so it gets fixed.

## A flaky test, found and fixed

The "remove from cart" test failed once when every test was run three times.

- **Symptom:** the test clicked delete, but the product stayed in the cart.
- **Evidence:** the Playwright trace showed the click, but no delete request was sent.
- **Cause:** the cart page shows the button before the script that makes it work has run.
- **Fix:** wait for the cart page to finish loading before using it. No sleep was added.
- **Check:** the three cart tests then passed eight times each, 24 out of 24.

## Layout

```
pages/    page objects: where things are and how to use them
tests/    ui/ and api/ tests: what should be true
utils/    API helpers and shared fixtures
```
