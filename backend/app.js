const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

const { mongodb } = require("./database/database");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Environment variables
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongodb();

// API Routes
app.use("", authRoutes);
app.use("", productRoutes);

// Deployment setup
if (process.env.NODE_ENV === "production") {
  const dirPath = path.resolve(__dirname, "./frontend/dist");
  app.use(express.static(dirPath));

  app.get("*", (req, res) => {
    res.sendFile(path.join(dirPath, "index.html"));
  });
}

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
