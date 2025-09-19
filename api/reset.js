// api/reset.js
import { state, logEvent } from "../utils/state.js";

export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  state.status = "normal";
  state.updatedAt = new Date();
  logEvent("reset", { nav: state.nav, liquidity: state.liquidity });

  res.json({ success: true, state });
}
