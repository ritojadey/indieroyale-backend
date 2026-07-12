const express = require("express");

const router = express.Router();

const {
  getOrders,
  getMyOrders,
  addOrder,
  updateOrderStatus,
} = require("../controllers/orderController");

const { protect, attachUserIfPresent } = require("../middleware/authMiddleware");

// GET LOGGED-IN USER'S OWN ORDERS (must come before "/:id"-style routes)
router.get("/my-orders", protect, getMyOrders);

// GET ALL ORDERS (used by admin dashboard)
router.get("/", getOrders);

// ADD ORDER (guest checkout allowed; attaches the user if logged in)
router.post("/", attachUserIfPresent, addOrder);

// UPDATE STATUS
router.put("/:id", updateOrderStatus);

module.exports = router;