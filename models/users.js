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
      fullname: { type: DataTypes.STRING, allowNull: false }, // 🔥 ada di DB
      username: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      password: { type: DataTypes.STRING, allowNull: false },
      token: { type: DataTypes.STRING, allowNull: true }, // 🔥 ada di DB
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "pending", // 🔥 sesuai DB
      },
      photo: {
        type: DataTypes.STRING, // nama file disimpan di sini
        allowNull: true,
      },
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
