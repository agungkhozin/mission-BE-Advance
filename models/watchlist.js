"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Watchlist extends Model {
    static associate(models) {
      Watchlist.belongsTo(models.Users, {
        foreignKey: "user_id",
        as: "user",
      });
      Watchlist.belongsTo(models.Movies, {
        foreignKey: "movie_id",
        as: "movie",
      });
    }
  }

  Watchlist.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      movie_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Watchlist",
      tableName: "watchlist",
      timestamps: false,
    }
  );

  return Watchlist;
};
