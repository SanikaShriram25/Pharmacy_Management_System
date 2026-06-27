const express = require("express");
const router = express.Router();

const {
  generateBill,
  getSales,
} = require("../controllers/saleController");

// Generate Bill
router.post("/bill", generateBill);

// Get Sales History
router.get("/", getSales);

module.exports = router;