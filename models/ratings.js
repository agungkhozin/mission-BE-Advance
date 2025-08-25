"use strict";

module.exports = (sequelize, DataTypes) => {
  const Ratings = sequelize.define(
    "Ratings",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      movie_id: {
        type: DataTypes.INTEGER,
        references: {
          model: "Movies",
          key: "movie_id",
        },
      },
      imdb: {
        type: DataTypes.STRING(10),
        allowNull: true,
      },
      rotten_tomatoes: {
        type: DataTypes.STRING(10),
        allowNull: true,
      },
      my_anime_list: {
        type: DataTypes.STRING(10),
        allowNull: true,
      },
    },
    {
      tableName: "ratings",
      timestamps: false, // karena tabel tidak ada createdAt/updatedAt
    }
  );

  Ratings.associate = (models) => {
    Ratings.belongsTo(models.Movies, {
      foreignKey: "movie_id",
      as: "movie",
    });
  };

  return Ratings;
};
