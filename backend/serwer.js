const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require("./Routes/products.js");

const app = express();
app.use(cors());
app.use(express.json());

// 🔌 Połączenie z MongoDB
mongoose
  .connect("mongodb://localhost:27017/produktyDB")
  .then(() => console.log("Połączono z MongoDB"))
  .catch(err => console.error("Błąd połączenia:", err));

// Routy
app.use("/products", productRoutes);

// Start serwera
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server działa na http://localhost:${PORT}`);
});
