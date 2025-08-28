"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Genres extends Model {
    static associate(models) {
      Genres.belongsToMany(models.Movies, {
        through: models.MovieGenres,
        foreignKey: "genre_id",
        otherKey: "movie_id",
      });
    }
  }

  Genres.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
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
