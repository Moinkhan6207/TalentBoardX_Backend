// src/utils/logger.js
export const logError = (err) => {
  // basic structured log on console (timestamp + name + stack)
  const time = new Date().toISOString();
  const name = err.name || 'Error';
  const message = err.message || String(err);
  const stack = err.stack || null;

  console.error(`[${time}] ${name}: ${message}`);
  if (stack) console.error(stack);
};

// Optional info logger
export const logInfo = (msg) => {
  console.log(`[${new Date().toISOString()}] INFO: ${msg}`);
};
