import fs from "fs";
import pdf from "pdf-parse";
import { openai } from "../llm/openaiClient.js";
import { loadVectors, saveVectors } from "../vector/vectorStore.js";

function chunkText(text, size = 500) {
  const chunks = [];
  for (let i = 0; i < text.length; i += size) {
    chunks.push(text.slice(i, i + size));
  }
  return chunks;
}

export async function ingestPdf(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdf(buffer);

  const vectors = loadVectors();
  const chunks = chunkText(data.text);

  for (const chunk of chunks) {
    if (!chunk.trim()) continue;

    const embedding = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: chunk
    });

    vectors.push({
      text: chunk,
      embedding: embedding.data[0].embedding,
      source: filePath
    });
  }

  saveVectors(vectors);
}