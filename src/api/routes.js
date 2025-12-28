import express from "express";
import multer from "multer";
import { ingestPdf } from "../ingest/ingestPdf.js";
import { queryRAG } from "../query/queryRAG.js";

const router = express.Router();

const upload = multer({
  dest: "data/pdfs/"
});

/**
 * Upload PDF & ingest into vector store
 */
router.post("/upload-pdf", upload.single("file"), async (req, res) => {
  try {
    await ingestPdf(req.file.path);
    res.json({ message: "PDF uploaded and indexed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Ask question (RAG)
 */
router.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    const answer = await queryRAG(question);
    res.json({ answer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;