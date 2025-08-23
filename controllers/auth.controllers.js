const Users = require("../models");
const bcrypt = require("bcrypt");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const multer = require("multer");
const crypto = require("crypto");
const config = require("../config/config");
const { mailTransporter } = require("../lib");
const { where } = require("sequelize");
const { request } = require("http");
const { token } = require("morgan");
const Op = require("sequelize");
const { text } = require("stream/consumers");
const { use } = require("react");

const profile = async (req, res, next) => {
  try {
    const user = await Users.findOne({
      where: { id: req.user.id },
    });
    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }
    return res.status(200).json({
      message: "Sukses",
      data: user,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
const login = async (req, res, next) => {
  try {
    const { email, password } = request.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "pastikan semua form yang dubutuhkan terisi",
      });
    }
    const user = await Users.findOne({
      where: {
        email,
      },
    });
    if (!user) {
      return res.status(401).json({
        message: "nama pengguna atau kata sandi salah",
      });
    }
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "nama pengguna atau kata sandi salah",
      });
    }
    if (user.status === "pending") {
      return res.status(403).json({
        message: "silahkan lakukan aktivasi terlebih dahulu",
      });
    }
    const token = jsonwebtoken.sign(
      {
        id: user.id,
        email: user.email,
      },
      config.jsonwebtokenKey,
      {
        expiresIn: 3600,
      }
    );
    return res.status(200).json({ token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const register = async (req, res, next) => {
  try {
    const { fullname, username, email, password } = req.body;
    if (!fullname || !username || !email || !password) {
      return res.status(400).json({
        message: "pastikan semua form yang dibutuhkan terisi dan valid",
      });
    }
    const user = await Users.findOne({
      where: {
        [Op.or]: [{ email }, { username }],
      },
    });
    if (user) {
      return res.status(400).json({
        message: "user dengan email/username tersebut sudah terdaftar",
      });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
    const token = crypto.randomUUID();
    await Users.create({
      fullname,
      username,
      email,
      password: hashedPassword,
      status: "pending",
      token,
    });
    const mailOptions = {
      from: config.smtp.sender,
      to: email,
      subject: "pendaftaran pengguna",
      text: `Pergi ke link berikut untuk melakukan aktivasi pengguna: http://localhost:3001/api/activation?token=${token}`,
    };
    await mailTransporter.sendMail(mailOptions);
    return res.status(201).json({
      message: "user terdaftar, cek email untuk aktivasi",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const activation = async (req, res, next) => {
  try {
    const { token } = req.query;
    const user = await Users.findOne({
      where: { token },
    });
    if (!user) {
      return res.status(400).json({
        message: "token tidak valid",
      });
    }
    user.token = null;
    user.status = "active";
    await user.save();
    return res.status(200).json({
      message: "aktivasi user berhasil",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const upload = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "pastikan masukkan file gambar",
      });
    }
    const user = await Users.findOne({
      where: {
        id: req.user.id,
      },
    });
    if (!user) {
      return res.status(404).json({
        message: "user tidak ditemukan",
      });
    }
    user.photo = req.file.filename;
    await user.save();
    return res.status(200).json({
      message: "gambar berhasil di-upload",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  login,
  register,
  activation,
  upload,
  profile,
};
