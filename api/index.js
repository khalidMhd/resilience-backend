// api/index.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

// Import endpoints
import streamHandler from "./stream.js";
import crisisHandler from "./crisis.js";
import resetHandler from "./reset.js";
import stateHandler from "./state.js";
import logsHandler from "./logs.js";
import proofHandler from "./proof.js";

const app = express();

// --- Global Middleware ---
app.use(cors());
app.use(express.json());

// --- Routes ---
app.get("/api/stream", streamHandler);
app.post("/api/crisis", crisisHandler);
app.post("/api/reset", resetHandler);
app.get("/api/state", stateHandler);
app.get("/api/logs", logsHandler);
app.get("/api/proof", proofHandler);

// --- Export as serverless function ---
export default app;
