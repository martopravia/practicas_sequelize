require("dotenv").config();
const { sequelize } = require("../models/index");
async function runAllSeeders() {
  await sequelize.sync({ force: true });
  console.log("Las tablas fueron creadas");
  await require("./userSeeder")();
  await require("./articleSeeder")();
}
runAllSeeders();
