const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();


// ================= MIDDLEWARE =================

app.use(express.json());

app.use(cors());


// ================= ROUTES =================

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/products", require("./routes/productRoutes"));

app.use("/api/orders", require("./routes/orderRoutes"));

app.use("/api/payment", require("./routes/paymentRoutes"));


// ================= PORT =================

const PORT = process.env.PORT || 5001;


// ================= START SERVER =================

const startServer = async () => {
  try {

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.log(err);
  }
};

startServer();