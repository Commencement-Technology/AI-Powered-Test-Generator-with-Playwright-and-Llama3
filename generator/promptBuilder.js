function buildPrompt(elements) {
  return `
You are a QA automation engineer.

Generate Playwright test code ONLY.
Return ONLY valid TypeScript code.
Do NOT include explanations.
Do NOT include markdown.
Do NOT include backticks.

Use this format:

import { test, expect } from '@playwright/test';

test('basic test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});

Page elements:
${JSON.stringify(elements, null, 2)}
`;
}

module.exports = { buildPrompt };