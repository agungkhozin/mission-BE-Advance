"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Genres extends Model {
    static associate(models) {
      Genres.belongsToMany(models.Movies, {
        through: models.MovieGenres,
        foreignKey: "genre_id",
      });
    }
  }
  Genres.init(
    {
      genre_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Genres",
      tableName: "genres",
      timestamps: false,
    }
  );
  return Genres;
};
