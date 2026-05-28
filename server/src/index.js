require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connectDb } = require('./config/db');

const PORT = process.env.PORT || 5000;

// Startup environment checks (do not log secret values)
/* eslint-disable no-console */
console.log('Starting Cookit server...');
console.log(`NODE_ENV=${process.env.NODE_ENV || 'undefined'}`);
console.log(`CLIENT_URL=${process.env.CLIENT_URL || 'undefined'}`);
console.log(`MONGO_URI=${process.env.MONGO_URI ? '[SET]' : '[NOT SET]'}`);
console.log(`JWT_SECRET=${process.env.JWT_SECRET ? '[SET]' : '[NOT SET]'}`);
console.log(`SPOONACULAR_API_KEY=${process.env.SPOONACULAR_API_KEY ? '[SET]' : '[NOT SET]'}`);
/* eslint-enable no-console */

async function start() {
  await connectDb();
  const server = http.createServer(app);
  server.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Cookit server listening on port ${PORT}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', err);
  process.exit(1);
});


