const env = require('./config/env');
const app = require('./app');
const { disconnectPrisma } = require('./config/prisma');

const server = app.listen(env.PORT, () => {
  console.log(`Converge API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
});

const shutdown = async (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    try {
      await disconnectPrisma();
      process.exit(0);
    } catch (err) {
      console.error('Error during shutdown:', err);
      process.exit(1);
    }
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
