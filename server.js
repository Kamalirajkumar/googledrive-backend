const express = require("express");
const mongoose = require("mongoose");
const cors=require("cors");


const app = express();

// middleware
app.use(cors());
app.use(express.json());


// test route (VERY IMPORTANT)
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// mongo connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));
  const transactionRoutes = require('./routes/transaction');
app.use('/api/transactions', transactionRoutes);


// port
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
