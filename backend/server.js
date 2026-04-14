const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ✅ Allow frontend to access images if needed
app.use(express.static("public"));

// ✅ SAME DATA for all routes
const products = [
  { id: 1, name: "Designer Saree", price: 40000 },
  { id: 2, name: "Party Gown", price: 100000 },
  { id: 3, name: "Bridal Lehenga", price: 200000 },
  { id: 4, name: "Designer Kurti", price: 5000 },
  { id: 5, name: "Western Dress", price: 10000 },
  { id: 6, name: "Anarkali Suit", price: 3000 },
  { id: 7, name: "Printed Saree", price: 30000 },
  { id: 8, name: "Fashion Top", price: 1500 },
  { id: 9, name: "Ethnic Kurta Set", price: 21000 },
  { id: 10, name: "Designer Salwar Suit", price: 7000 }
];

// ✅ SUPPORT ALL POSSIBLE ROUTES (important)
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

// ✅ catch-all (VERY IMPORTANT FIX)
app.get("*", (req, res) => {
  res.send("Route working but not defined");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});