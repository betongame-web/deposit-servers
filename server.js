require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const depositRoutes = require("./routes/deposits");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Deposit server is running");
});

app.use("/api/deposits", depositRoutes);

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection failed:", err);
  }
}

start();