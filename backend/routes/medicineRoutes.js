const express = require("express");
const router = express.Router();

const {
  addMedicine,
  getMedicines,
  getMedicineById,
  updateMedicine,
  deleteMedicine
} = require("../controllers/medicineController");

const protect = require("../middleware/authMiddleware");

// Add Medicine
router.post("/add", protect, addMedicine);

// Get All Medicines
router.get("/", protect, getMedicines);

router.get("/:id", protect, getMedicineById);

// Update Medicine
router.put("/:id", protect, updateMedicine);

// Delete Medicine
router.delete("/:id", protect, deleteMedicine);

module.exports = router;