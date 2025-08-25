"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Genres extends Model {
    static associate(models) {
      Genres.belongsToMany(models.Movies, {
        through: models.MovieGenres,
        foreignKey: "genre_id", // FK di tabel pivot movie_genres
        otherKey: "movie_id", // FK pasangan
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
        allowNull: true, // sesuai di DB NULL diperbolehkan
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
