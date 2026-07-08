const express = require("express");

const router = express.Router();

const {
  getOrders,
  addOrder,
  updateOrderStatus,
} = require("../controllers/orderController");


// GET ALL ORDERS
router.get("/", getOrders);

// ADD ORDER
router.post("/", addOrder);


// UPDATE STATUS
router.put("/:id", updateOrderStatus);


module.exports = router;