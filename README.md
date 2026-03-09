# 🤖 AI Playwright Test Generator

An AI-powered tool that automatically generates **Playwright UI tests** by analyzing a webpage and using **Llama 3** to create automation scripts.

This project demonstrates how **Large Language Models (LLMs)** can assist QA engineers by generating Playwright tests directly from webpage structures.

---

## 🚀 Overview

Writing UI automation tests manually can be repetitive and time-consuming.  
This project explores how AI can automate test creation by analyzing a webpage’s DOM elements.

The system works by:

1. Crawling a webpage
2. Extracting form elements and UI components
3. Sending the page structure to Llama3
4. Generating Playwright test scripts
5. Saving the generated test file
6. Running tests with Playwright

---

## 🏗 Architecture

```
Website URL
   ↓
Crawler
   ↓
DOM Parser
   ↓
Prompt Builder
   ↓
Llama3 (via Ollama)
   ↓
Generate Playwright Test
   ↓
Save Test File
   ↓
Run Playwright Tests
```

---

## 🧰 Tech Stack

- Node.js
- Playwright
- Ollama
- Llama 3
- Axios
- Cheerio

---

## 📁 Project Structure

```
ai-playwright-test-generator
│
├── generator
│   ├── crawler.js
│   ├── domParser.js
│   ├── promptBuilder.js
│   ├── llmClient.js
│   └── testWriter.js
│
├── tests
│   └── generated
│       └── ai-generated.spec.ts
│
├── runGenerator.js
├── package.json
└── README.md
```

---

## ⚙️ Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Ollama
- Playwright

---

## 📦 Install Dependencies

Clone the repository:

```bash
git clone https://github.com/yourusername/ai-playwright-test-generator.git
cd ai-playwright-test-generator
```

Install project dependencies:

```bash
npm install
```

Install Playwright test framework:

```bash
npm install -D @playwright/test
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## 🧠 Install Ollama and Llama3

Download Ollama:

https://ollama.com

Pull the Llama3 model:

```bash
ollama pull llama3
```

Start the Ollama server:

```bash
ollama serve
```

---

## ▶️ Run the AI Test Generator

Run the generator script:

```bash
node runGenerator.js
```

Example output:

```
AI test saved to tests/generated/ai-generated.spec.ts
AI test generated successfully!
```

---

## 🧪 Run Generated Playwright Tests

Run the tests:

```bash
npx playwright test
```

Run with browser UI:

```bash
npx playwright test --headed
```

---

## 🌐 Example Demo Site

You can test the generator using automation-friendly websites such as:

```
https://www.saucedemo.com
```

Example login credentials:

```
username: standard_user
password: secret_sauce
```

---

## 📄 Example Generated Test

```ts
import { test, expect } from '@playwright/test';

test('login test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

});
```

---

## ⚠️ Challenges

Some challenges encountered while building this project:

- AI responses sometimes include markdown formatting
- AI may guess incorrect selectors
- Prompt design significantly affects output quality

Improving prompt engineering and DOM extraction can greatly increase reliability.

---

## 🔮 Future Improvements

Potential enhancements for this project:

- Generate multiple test scenarios automatically
- Detect user flows (login, checkout, etc.)
- Add API test generation
- Integrate CI/CD pipelines
- Support additional LLM models

---

## 📝 Medium Article

A full tutorial explaining this project:

```
https://medium.com/@sharikanargis25/i-built-an-ai-that-writes-playwright-tests-automatically-using-llama-3-7304bb6e2dd8

```

---

## 🤝 Contributing

Contributions are welcome!  
Feel free to open issues or submit pull requests.

---

⭐ If you found this project useful, consider giving it a star on GitHub!
