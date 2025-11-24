// routes/products.js
const express = require("express");
const router = express.Router();
const { filterProducts } = require("../kontroler/ProduktKontroler.js");

router.get("/filter", filterProducts);

module.exports = router;
