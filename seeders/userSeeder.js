const User = require("../models/User");
const { fakerES: faker } = require("@faker-js/faker");
const users = [];
async function userSeeders() {
  for (let i = 0; i < 20; i++) {
    users.push({
      firstname: faker.person.firstName(),
      lastname: faker.person.lastName(),
      email: faker.internet.email(),
      password: faker.internet.password(),
    });
  }
  await User.bulkCreate(users);
  console.log("Se corrió el seeder de usuarios");
}
module.exports = userSeeders;
