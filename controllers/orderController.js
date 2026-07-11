const Order = require("../models/Order");


// GET ALL ORDERS
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({
      createdAt: -1,
    });

    res.status(200).json(orders);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// GET LOGGED-IN USER'S OWN ORDERS
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json(orders);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// ADD ORDER
exports.addOrder = async (req, res) => {
  try {

    const order = new Order({
      user: req.user ? req.user._id : undefined,
      customerName: req.body.customerName,
      phone: req.body.phone,
      address: req.body.address,
      products: req.body.products,
      totalAmount: req.body.totalAmount,
      paymentMethod: req.body.paymentMethod,
      paymentId: req.body.paymentId,
      status: "Pending",
    });

    await order.save();

    res.status(201).json({
      success: true,
      order,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE ORDER STATUS
exports.updateOrderStatus = async (req, res) => {
  try {

    const updatedOrder =
      await Order.findByIdAndUpdate(
        req.params.id,
        {
          status: req.body.status,
        },
        {
          new: true,
        }
      );

    res.status(200).json(updatedOrder);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};