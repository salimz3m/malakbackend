const products = require("../data/products");

// GET /api/products
function getAll(req, res) {
  const { category } = req.query;
  if (category) {
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
    return res.json(filtered);
  }
  res.json(products);
}

// GET /api/products/:id
function getOne(req, res) {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
}

module.exports = { getAll, getOne };
