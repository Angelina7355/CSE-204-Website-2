import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: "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",
});

const response = openai.responses.create({
  model: "gpt-5-nano",
  input: "write a haiku about ai",
  store: true,
});

response.then((result) => console.log(result.output_text));