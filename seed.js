const mongoose = require("mongoose");
const Product = require("./models/Product");
const { products } = require("./data/products"); // copy same file

require("dotenv").config();

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await Product.deleteMany(); // clear old
  await Product.insertMany(products);

  console.log("Data inserted ✅");
  process.exit();
};

seedData();