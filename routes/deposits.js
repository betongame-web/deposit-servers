const express = require("express");
const router = express.Router();
const Deposit = require("../models/Deposit");

router.post("/", async (req, res) => {
  try {
    const { customerId, amount } = req.body;

    if (!customerId || amount === undefined) {
      return res.status(400).json({
        success: false,
        message: "customerId and amount are required",
      });
    }

    const saved = await Deposit.create({
      customerId: String(customerId).trim(),
      amount: Number(amount),
    });

    return res.status(201).json({
      success: true,
      data: {
        customerId: saved.customerId,
        amount: saved.amount,
      },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

router.get("/", async (_req, res) => {
  try {
    const rows = await Deposit.find({}, { _id: 0, customerId: 1, amount: 1 }).sort({ createdAt: -1 });

    return res.json({
      success: true,
      data: rows,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;