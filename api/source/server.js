require("dotenv").config({ quiet: true });
const { PrismaClient } = require("@prisma/client");
const { createApp } = require("./app");
const { addSampleData } = require("./sample-data");

const port = Number(process.env.PORT) || 5000;
const host = process.env.HOST || "127.0.0.1"; // Visitors come in through nginx.
const SAMPLE_DATA_INTERVAL = 6 * 60 * 60 * 1000;

const database = new PrismaClient();
const server = createApp(database).listen(port, host, () => {
  console.log(`CoWorkoholics API listening on http://${host}:${port}`);
});
server.on("error", (error) => {
  console.error(error.message);
  process.exit(1);
});

async function refreshSampleData() {
  try {
    await addSampleData(database);
  } catch (error) {
    console.error("The sample data could not be added:", error.message);
  }
}
refreshSampleData();
setInterval(refreshSampleData, SAMPLE_DATA_INTERVAL).unref();

function shutDown() {
  server.close(async () => {
    await database.$disconnect();
    process.exit(0);
  });
  server.closeIdleConnections();
}
process.on("SIGINT", shutDown);
process.on("SIGTERM", shutDown);
