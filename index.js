import { createServer } from 'http';
import './src/models/index.js';
import { connectDB } from './src/config/postgres.config.js';
import app from './app.js';

// Validate required environment variables
const requiredEnvVars = ['JWT_SECRET', 'DB_PASSWORD'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error('❌ Missing required environment variables:', missingEnvVars.join(', '));
  process.exit(1);
}

const PORT = process.env.PORT || 3000;

// Connect DB → Then start server
async function startServer() {
  try {
    await connectDB();
    const server = createServer(app);

    server.listen(PORT, () => {
      console.log(`\n⚡️ Server is running at http://localhost:${PORT}`);
      console.log(`📚 API documentation at http://localhost:${PORT}/api-docs`);
      console.log(`🔒 Environment: ${process.env.NODE_ENV || 'development'}\n`);
    });
  } catch (error) {
    console.error('❌ Error starting the server:', error);
    process.exit(1);
  }
}

startServer();
