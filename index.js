const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= DATABASE =================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "node_crud",
});

db.connect((err) => {
  if (err) {
    console.log("Database error:", err);
  } else {
    console.log("MySQL Connected!");
  }
});

// ================= ROUTE TEST =================
app.get("/", (req, res) => {
  res.send("API NODE + MYSQL JALAN 🔥");
});

// ================= GET ALL PRODUCTS =================
app.get("/products", (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json({ error: err });
    } else {
      res.json(result);
    }
  });
});

// ================= GET PRODUCT BY ID =================
app.get("/products/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err });
    } else if (result.length === 0) {
      res.status(404).json({ message: "Product tidak ditemukan" });
    } else {
      res.json(result[0]);
    }
  });
});

// ================= CREATE PRODUCT =================
app.post("/products", (req, res) => {
  const { name, price, stock } = req.body;

  if (!name || !price || !stock) {
    return res.status(400).json({ message: "Data tidak lengkap" });
  }

  const sql = "INSERT INTO products (name, price, stock) VALUES (?, ?, ?)";

  db.query(sql, [name, price, stock], (err, result) => {
    if (err) {
      res.status(500).json({ error: err });
    } else {
      res.json({
        message: "Product berhasil ditambahkan",
        id: result.insertId,
      });
    }
  });
});

// ================= UPDATE PRODUCT =================
app.put("/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, stock } = req.body;

  if (!name || !price || !stock) {
    return res.status(400).json({ message: "Data tidak lengkap" });
  }

  const sql = "UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?";

  db.query(sql, [name, price, stock, id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err });
    } else {
      res.json({ message: "Product berhasil diupdate" });
    }
  });
});

// ================= DELETE PRODUCT =================
app.delete("/products/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err });
    } else {
      res.json({ message: "Product berhasil dihapus" });
    }
  });
});

// ================= SERVER =================
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
