import express from "express";
import routes from "./api/routes.js";

const app = express();
app.use(express.json());

app.use("/api", routes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 RAG API running on http://localhost:${PORT}`);
});