"use strict";
module.exports = (sequelize, DataTypes) => {
  const Users = sequelize.define(
    "Users",
    {
      user_id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      username: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      password: { type: DataTypes.STRING, allowNull: false },
    },
    {
      tableName: "users",
      timestamps: false,
    }
  );

  Users.associate = (models) => {
    Users.hasMany(models.Ratings, {
      foreignKey: "user_id",
      as: "ratings",
    });
  };

  return Users;
};
