export default App;


// =========================
// FRONTEND LOGGING (OPTIONAL)
// =========================

// File: frontend/src/logger.js

export const log = async (message) => {
  await fetch('http://localhost:3001/log', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message })
  });
};