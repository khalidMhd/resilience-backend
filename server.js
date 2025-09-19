import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

// Import endpoints
import streamHandler from "./api/stream.js";
import crisisHandler from "./api/crisis.js";
import resetHandler from "./api/reset.js";
import stateHandler from "./api/state.js";
import logsHandler from "./api/logs.js";
import proofHandler from "./api/proof.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;

// --- Routes ---
app.get("/api/stream", streamHandler);
app.post("/api/crisis", crisisHandler);
app.post("/api/reset", resetHandler);
app.get("/api/state", stateHandler);
app.get("/api/logs", logsHandler);
app.get("/api/proof", proofHandler);

// --- Start server ---
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
