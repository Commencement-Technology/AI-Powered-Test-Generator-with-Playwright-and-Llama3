const { getPageHTML } = require('./generator/crawler');
const { extractElements } = require('./generator/domParser');
const { buildPrompt } = require('./generator/promptBuilder');
const { generateTests } = require('./generator/llmClient');
const { writeTest } = require('./generator/testWriter');

async function run(url) {

  const html = await getPageHTML(url);

  const elements = extractElements(html);

  const prompt = buildPrompt(elements);

  const testCode = await generateTests(prompt);

writeTest(testCode);

  console.log("AI test generated successfully!");
}

run("https://www.saucedemo.com/");