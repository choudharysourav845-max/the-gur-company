import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";
import { getConfig } from "./config/env.js";

let config;
let databaseConnected = false;
try {
  config = getConfig();
} catch (error) {
  console.error(`Backend configuration error: ${error.message}`);
  process.exitCode = 1;
}

if (config) {
  try {
    await connectDatabase(config.mongoUri);
    databaseConnected = true;
  } catch {
    console.error(
      "MongoDB connection failed. Check MONGODB_URI, database network access, and credentials in backend/.env."
    );
    process.exitCode = 1;
  }
}

if (databaseConnected) {
  createApp(config).listen(config.port, () => {
    console.info(`The Gur Company API is listening on port ${config.port}`);
  });
}
