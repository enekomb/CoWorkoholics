// Adds the rooms and the sample meetings. It deletes nothing, so it can be repeated.
const { PrismaClient } = require("@prisma/client");
const { addSampleData } = require("../source/sample-data");

const database = new PrismaClient();
addSampleData(database)
  .then(() => console.log("The sample data is ready."))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => database.$disconnect());
