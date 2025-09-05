const Article = require("../models/Article");
const { fakerES: faker } = require("@faker-js/faker");
const articles = [];
async function articleSeeders() {
  for (let i = 0; i < 20; i++) {
    articles.push({
      title: faker.book.title(),
      content: faker.lorem.paragraph(2),
      author: faker.book.author(),
      UserId: faker.number.int({ min: 1, max: 20 }),
    });
  }
  await Article.bulkCreate(articles);
  console.log("Se corrió el seeder de artículos");
}
module.exports = articleSeeders;
