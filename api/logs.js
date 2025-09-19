// api/logs.js
import { logs } from "../utils/state.js";

export default function handler(req, res) {
  const limit = parseInt(req.query.limit) || 100;
  res.json(logs.slice(-limit));
}
