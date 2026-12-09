import { prisma } from "./config/database";
import express from "express";
import userRoutes from "./modules/user/user.routes";
import { errorHandler } from "./middlewares/error.middleware";
import { envValidation } from "./config/env";

const PORT = process.env.PORT || 3001;

const app = express();

app.use(express.json());

// Register user routes
app.use("/api/users", userRoutes);

// Global error handler — always after routes
app.use(errorHandler);

let server: ReturnType<typeof app.listen>;

async function startServer() {
  try {
    envValidation();

    await prisma.$connect();
    console.log("PostgreSQL connected successfully!");

    server = app.listen(PORT, () => {
      console.log(`User service running on port ${PORT}`);
    });

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
}

let isShuttingDown = false;

function shutdown(signal: string) {
  if (isShuttingDown) return;
  isShuttingDown = true;

  console.log(`${signal} received. Shutting down gracefully...`);

  const shutdownTimeout = setTimeout(() => {
    console.error("Shutdown timed out. Forcing connections to close.");

    server.closeAllConnections();
  }, 10_000);


  server.close(async () => {
    console.log("HTTP server closed");

    clearTimeout(shutdownTimeout);

    try {
      await prisma.$disconnect();
      console.log("PostgreSQL disconnected successfully.");

      process.exit(0);
    }catch (error) {
      console.error("Error during Prisma disconnection:", error);
      process.exit(1);
    }
  });
}

startServer();