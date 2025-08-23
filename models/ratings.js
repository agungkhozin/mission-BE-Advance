"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Ratings extends Model {
    static associate(models) {
      Ratings.belongsTo(models.Users, { foreignKey: "user_id" });
      Ratings.belongsTo(models.Movies, { foreignKey: "movie_id" });
    }
  }
  Ratings.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      movie_id: DataTypes.INTEGER,
      user_id: DataTypes.INTEGER,
      rating: DataTypes.INTEGER,
      review: DataTypes.TEXT,
    },
    {
      sequelize,
      modelName: "Ratings",
      tableName: "ratings",
      timestamps: false,
    }
  );
  return Ratings;
};
