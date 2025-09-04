const { Sequelize, Model, DataTypes } = require("sequelize");
class Article extends Model {
  static initModel(sequelize) {
    Article.init(
      {
        title: DataTypes.STRING,
        content: DataTypes.STRING,
        author: DataTypes.STRING,
      },
      { sequelize, modelName: "Article" }
    );
    return Article;
  }
}

module.exports = Article;
