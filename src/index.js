const config = require("../config.json");

function startOffice() {
  console.log("HASIR HAAT AI OFFICE");
  console.log("Project:", config.project.name);
  console.log("AI Office Started Successfully!");
}

startOffice();

module.exports = { startOffice };
