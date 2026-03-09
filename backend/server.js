require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes.js");
const qrRoutes = require("./routes/qrRoutes.js");
const {redirectQR} = require("./controllers/redirectController.js");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/qr",qrRoutes);

app.get("/r/:id",redirectQR);

app.listen(5000,()=>{
  console.log("Server running");
});