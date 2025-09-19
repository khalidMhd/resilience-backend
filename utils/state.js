// utils/state.js
let state = {
  nav: 1000,
  liquidity: 500,
  status: "normal",
  updatedAt: new Date(),
};

let logs = [];
let clients = [];

// --- Logging helper ---
function logEvent(event, details) {
  logs.push({ ts: new Date(), event, details });
  if (logs.length > 1000) logs.shift();
}

// --- Drift function ---
function startDrift() {
  setInterval(() => {
    if (state.status === "normal") {
      const navChange = state.nav * (Math.random() * 0.005 - 0.0025);
      const liquidityChange = state.liquidity * (Math.random() * 0.005 - 0.0025);
      state.nav += navChange;
      state.liquidity += liquidityChange;
      state.updatedAt = new Date();
      logEvent("drift", { nav: state.nav, liquidity: state.liquidity });

      // Push to SSE clients
      clients.forEach(res => {
        res.write(`data: ${JSON.stringify({
          nav: state.nav,
          liquidity: state.liquidity,
          status: state.status,
          ts: new Date(),
        })}\n\n`);
      });
    }
  }, 1000);
}
startDrift();

export { state, logs, logEvent, clients };
