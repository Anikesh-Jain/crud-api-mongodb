const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model.js");
const productsRoute = require("./routes/product.route");
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/api/products", productsRoute);

app.get("/", (req, res) => {
  res.send("Hello from Node API server updated");
});

mongoose
  .connect(
    "YOUR_MONGODB_CONNECTION_STRING",
    // Add your MongoDB connection string here
  )
  .then(() => {
    console.log("Connected to Database");

    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });
