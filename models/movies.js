"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Movies extends Model {
    static associate(models) {
      Movies.hasMany(models.Ratings, { foreignKey: "movie_id" });
      Movies.hasMany(models.Watchlist, { foreignKey: "movie_id" });
      Movies.belongsToMany(models.Genres, {
        through: models.MovieGenres,
        foreignKey: "movie_id",
        otherKey: "genre_id",
      });
    }
  }

  Movies.init(
    {
      movie_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: DataTypes.TEXT,
      image: DataTypes.STRING,
      type: DataTypes.STRING,
      age_rating: DataTypes.STRING,
      duration: DataTypes.INTEGER,
      episodes: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Movies",
      tableName: "movies",
      timestamps: false,
    }
  );

  return Movies;
};
