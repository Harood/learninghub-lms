import dns from "node:dns";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const port = Number(process.env.PORT) || 5000;

try {
  await connectDatabase();
  app.locals.databaseReady = true;
  app.listen(port, () => console.log(`LearnHub API listening on port ${port}`));
} catch (error) {
  console.error(`Unable to start LearnHub: ${error.message}`);
  process.exitCode = 1;
}
