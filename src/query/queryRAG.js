import { openai } from "../llm/openaiClient.js";
import { loadVectors, search } from "../vector/vectorStore.js";

export async function queryRAG(question) {
  const embedding = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: question
  });

  const vectors = loadVectors();
  const matches = search(embedding.data[0].embedding, vectors);

  const context = matches.map(m => m.text).join("\n");

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Answer only using the context below." },
      { role: "user", content: `Context:\n${context}\n\nQuestion:\n${question}` }
    ]
  });

  return completion.choices[0].message.content;
}
