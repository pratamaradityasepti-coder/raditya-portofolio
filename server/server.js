const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const db = require("./database");

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());
app.use(express.json());

// Menampilkan file HTML, CSS, dan JS
app.use(express.static(path.join(__dirname, "..")));

// =====================================
// API UTAMA
// =====================================

app.get("/api", (req, res) => {
  res.json({
    success: true,
    message: "Raditya Portfolio API is running!",
  });
});

// =====================================
// 1. API PROFIL
// =====================================

app.get("/api/profile", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM profiles ORDER BY id DESC LIMIT 1",
    );

    res.json({
      success: true,
      data: rows[0] || null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data profil.",
    });
  }
});

// =====================================
// 2. API SKILLS
// =====================================

app.get("/api/skills", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM skills ORDER BY id ASC");

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data skills.",
    });
  }
});

// =====================================
// 3. API EDUCATION
// =====================================

app.get("/api/education", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM education ORDER BY id DESC");

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data pendidikan.",
    });
  }
});

// =====================================
// 4. API PROJECTS
// =====================================

app.get("/api/projects", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM projects ORDER BY id DESC");

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data project.",
    });
  }
});

// =====================================
// 5. API EXPERIENCES
// =====================================

app.get("/api/experiences", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM experiences ORDER BY id DESC");

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data pengalaman.",
    });
  }
});

// =====================================
// 6. API CONTACT FORM
// =====================================

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Semua kolom wajib diisi.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Format email tidak valid.",
      });
    }

    await db.query(
      `INSERT INTO contact_messages
            (name, email, subject, message)
            VALUES (?, ?, ?, ?)`,
      [name.trim(), email.trim(), subject.trim(), message.trim()],
    );

    res.status(201).json({
      success: true,
      message: "Pesan berhasil dikirim!",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Gagal menyimpan pesan.",
    });
  }
});

// =====================================
// MENJALANKAN SERVER
// =====================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("RADITYA PORTFOLIO SERVER");
  console.log("--------------------------------");
  console.log(`Server aktif di port ${PORT}`);
  console.log("MySQL API siap digunakan");
});
