// api/proof.js
import { state, logs } from "../utils/state.js";

export default function handler(req, res) {
  res.json({
    state,
    logs: logs.slice(-20),
  });
}
