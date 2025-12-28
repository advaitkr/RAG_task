import fs from "fs";
import path from "path";
import { cosineSimilarity } from "./similarity.js";

const VECTOR_FILE = path.resolve("data/vectors.json");

/**
 * Load all stored vectors
 */
export function loadVectors() {
  if (!fs.existsSync(VECTOR_FILE)) {
    return [];
  }

  const raw = fs.readFileSync(VECTOR_FILE, "utf-8");
  return JSON.parse(raw);
}

/**
 * Save vectors to disk
 */
export function saveVectors(vectors) {
  fs.writeFileSync(
    VECTOR_FILE,
    JSON.stringify(vectors, null, 2),
    "utf-8"
  );
}

/**
 * Search top-K similar vectors
 */
export function search(queryEmbedding, vectors, topK = 3) {
  return vectors
    .map((v) => ({
      text: v.text,
      source: v.source,
      score: cosineSimilarity(queryEmbedding, v.embedding)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}