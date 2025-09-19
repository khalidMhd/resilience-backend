// api/crisis.js
import { state, logEvent } from "../utils/state.js";

export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  const { type } = req.body;
  if (!["cyber", "freeze"].includes(type)) return res.status(400).json({ error: "Invalid type" });

  state.status = "crisis";
  if (type === "cyber") {
    state.nav *= 0.8;
    state.liquidity *= 0.9;
  } else if (type === "freeze") {
    state.nav *= 0.5;
    state.liquidity *= 0.5;
  }
  state.updatedAt = new Date();
  logEvent("crisis", { type, nav: state.nav, liquidity: state.liquidity });

  res.json({ success: true, state });
}
