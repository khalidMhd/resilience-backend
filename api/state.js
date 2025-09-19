// api/state.js
import { state } from "../utils/state.js";

export default function handler(req, res) {
  res.json(state);
}
