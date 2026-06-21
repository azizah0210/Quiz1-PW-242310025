require("dotenv").config();
const express = require("express");
const db = require("./models");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

db.sequelize
  .authenticate()
  .then(() => {
    console.log("✓ Koneksi ke database MySQL berhasil!");
  })
  .catch((err) => {
    console.error("✗ Koneksi ke database gagal:", err.message);
    process.exit(1);
  });

const artistRoutes = require("./routes/artistRoutes");
app.use("/api/artists", artistRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Server berjalan dengan baik",
    status: "active",
    timestamp: new Date(),
  });
});

app.get("/api/info", (req, res) => {
  res.json({
    message: "API sukses konek",
    version: "1.0.0",
    status: "active",
    database: "Connected with Sequelize",
    timestamp: new Date(),
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: err.message,
  });
});

// Start Server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ API available at http://localhost:${PORT}`);
});
