"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Ratings extends Model {
    static associate(models) {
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
      movie_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      imdb: DataTypes.FLOAT,
      rotten_tomatoes: DataTypes.FLOAT,
      my_anime_list: DataTypes.FLOAT,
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
