const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { Users } = require("../models");
const config = require("../config/config");

const register = async (req, res) => {
  try {
    console.log("REGISTER BODY:", req.body);

    const { fullname, username, email, password } = req.body;

    // cek email
    const existingUser = await Users.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // generate verification token
    const verificationToken = crypto.randomBytes(32).toString("hex");

    // simpan user
    const newUser = await Users.create({
      fullname,
      username,
      email,
      password: hashedPassword,
      token: verificationToken,
      status: "pending",
    });

    // bikin link verifikasi (sementara return di response, bisa kamu kirim lewat email nanti)
    const verifyUrl = `http://localhost:3001/api/auth/verify-email?token=${verificationToken}`;

    return res.status(201).json({
      message: "User registered successfully. Please verify your email.",
      verifyUrl,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// VERIFY EMAIL
const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).json({ message: "Token required" });

    const user = await Users.findOne({ where: { token } });
    if (!user) return res.status(400).json({ message: "Invalid token" });

    user.status = "active"; // <<< konsisten, biar login cek "active"
    user.token = null; // kosongkan token setelah verifikasi
    await user.save();

    return res.json({
      message: "Email verified successfully. You can now login.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await Users.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // hanya user dengan status "active" yang bisa login
    if (user.status !== "active") {
      return res.status(403).json({
        message: "Please verify your email before logging in",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.user_id, email: user.email },
      config.jwtKey,
      { expiresIn: "5h" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const profile = async (req, res) => {
  try {
    const user = await Users.findByPk(req.user.id, {
      attributes: { exclude: ["password"] },
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ message: "Profile fetched", user });
  } catch (err) {
    console.error("Profile error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const activation = async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) {
      return res.status(400).json({ message: "Token is required" });
    }

    const user = await Users.findOne({ where: { token } });
    if (!user) {
      return res.status(400).json({ message: "Invalid Verification Token" });
    }

    user.status = "active"; // <<< disamain juga
    user.token = null;
    await user.save();

    return res.json({ message: "Email Verified Successfully" });
  } catch (err) {
    console.error("Activation error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const upload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Pastikan masukkan file gambar",
      });
    }

    const user = await User.findOne({
      where: { id: req.user.id }, // req.user.id harus ada dari middleware auth
    });

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    user.photo = req.file.filename;
    await user.save();

    return res.status(200).json({
      message: "Gambar berhasil di-upload",
      data: {
        id: user.id,
        email: user.email,
        photo: user.photo,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Terjadi kesalahan pada server",
    });
  }
};

module.exports = {
  register,
  verifyEmail,
  login,
  profile,
  activation,
  upload,
};
