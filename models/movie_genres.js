"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class MovieGenres extends Model {
    static associate(models) {
      MovieGenres.belongsTo(models.Movies, { foreignKey: "movie_id" });
      MovieGenres.belongsTo(models.Genres, { foreignKey: "genre_id" });
    }
  }

  MovieGenres.init(
    {
      movie_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
      genre_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
    },
    {
      sequelize,
      modelName: "MovieGenres",
      tableName: "movie_genres",
      timestamps: false,
    }
  );

  return MovieGenres;
};
