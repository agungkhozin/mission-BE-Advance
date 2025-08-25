"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Users extends Model {
    static associate(models) {
      Users.hasMany(models.Ratings, { foreignKey: "user_id" });
    }
  }
  Users.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      photo: DataTypes.STRING,
      username: DataTypes.STRING,
      email: DataTypes.STRING,
      fullname: DataTypes.STRING,
      password: DataTypes.STRING,
      status: DataTypes.STRING,
      token: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Users",
      tableName: "users",
      timestamps: false,
    }
  );
  return Users;
};
