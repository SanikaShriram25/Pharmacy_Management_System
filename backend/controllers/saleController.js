const Sale = require("../models/Sale");
const Medicine = require("../models/Medicine");

// Generate Bill
const generateBill = async (req, res) => {
  try {
    const { medicineId, quantity } = req.body;

    // Find medicine
    const medicine = await Medicine.findById(medicineId);

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    // Check stock
    if (medicine.stock < quantity) {
      return res.status(400).json({
        message: "Insufficient stock",
      });
    }

    // Calculate total
    const totalAmount = medicine.price * quantity;

    // Save Sale
    const sale = new Sale({
      medicineName: medicine.name,
      quantity,
      price: medicine.price,
      totalAmount,
    });

    await sale.save();

    // Reduce stock
    medicine.stock -= quantity;
    await medicine.save();

    res.status(201).json({
      message: "Bill Generated Successfully",
      sale,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Sales
const getSales = async (req, res) => {
  try {
    const sales = await Sale.find().sort({ createdAt: -1 });

    res.json(sales);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  generateBill,
  getSales,
};