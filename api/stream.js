// api/stream.js
import { clients, state } from "../utils/state.js";

export default function handler(req, res) {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  // Send initial state immediately
  res.write(`data: ${JSON.stringify({
    nav: state.nav,
    liquidity: state.liquidity,
    status: state.status,
    ts: new Date()
  })}\n\n`);

  // Heartbeat every 15s to keep connection alive
  const heartbeat = setInterval(() => {
    res.write(": heartbeat\n\n");
  }, 15000);

  // Add this client to the list
  clients.push(res);

  // Remove client on disconnect
  req.on("close", () => {
    clearInterval(heartbeat);
    const index = clients.indexOf(res);
    if (index > -1) clients.splice(index, 1);
  });
}
