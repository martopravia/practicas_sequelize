const { Sequelize, Model, DataTypes } = require("sequelize");
class User extends Model {
  static initModel(sequelize) {
    User.init(
      {
        firstname: DataTypes.STRING,
        lastname: DataTypes.STRING,
        email: DataTypes.STRING,
        password: DataTypes.STRING,
      },
      { sequelize, modelName: "User" }
    );
    return User;
  }
}
module.exports = User;
