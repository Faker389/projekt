// controllers/productController.js
const Product = require("../Model/ProduktModel.js");

exports.filterProducts = async (req, res) => {
  try {
    const { type } = req.query;

    // Zadanie 1 – produkty tańsze niż maxCena
    if (type === "tansze") {
      const maxCena = Number(req.query.maxCena);
      const result = await Product.find({ cena: { $lt: maxCena } })
        .sort({ cena: 1 }); // rosnąco
      return res.json(result);
    }

    // Zadanie 2 – produkty z rabatem większym niż minRabat
    if (type === "rabat") {
      const minRabat = Number(req.query.minRabat);
      const result = await Product.find({ rabat: { $gt: minRabat } })
        .select("nazwa cena rabat")
        .sort({ rabat: -1 }); // malejąco
      return res.json(result);
    }

    // Zadanie 3 – produkty z wybranej kategorii
    if (type === "kategoria") {
      const kat = req.query.kategoria;
      const result = await Product.find({ kategoria: kat })
        .sort({ cena: 1 });
      return res.json(result);
    }

    res.status(400).json({ error: "Nieznany typ zapytania" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
