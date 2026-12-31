const config = require("./config.json");
const office = require("./src/index.js");
const logger = require("./src/logger.js");

logger.info("Starting project test...");

console.log("Project:", config.project.name);
console.log("Office configuration:", office.startOffice ? "OK" : "ERROR");

logger.info("Project test completed.");
