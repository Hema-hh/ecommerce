const express = require('express');
const products = require('./data/products');
const cors = require('cors');


const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/images', express.static('images'));

/* ===========================
   GET ALL PRODUCTS
=========================== */
app.get('/api/products', (req, res) => {
  res.json(products);
});

/* ===========================
   GET SINGLE PRODUCT
=========================== */
app.get('/api/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

/* ===========================
   ADD PRODUCT
=========================== */
app.post('/api/products', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    ...req.body
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

/* ===========================
   UPDATE PRODUCT
=========================== */
app.put('/api/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);

  if (product) {
    product.title = req.body.title || product.title;
    product.price = req.body.price || product.price;
    product.category = req.body.category || product.category;
    product.image = req.body.image || product.image;
    product.description = req.body.description || product.description;

    res.json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

/* ===========================
   DELETE PRODUCT
=========================== */
app.delete('/api/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === productId);

  if (index !== -1) {
    products.splice(index, 1);
    res.json({ message: "Product deleted successfully" });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

/* ===========================
   ROOT
=========================== */
app.get('/', (req, res) => {
  res.send("Product API Running...");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});