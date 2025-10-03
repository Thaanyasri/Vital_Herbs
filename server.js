// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const plantRoutes = require("./routes/plants");
const symptomRoutes = require("./routes/symptomRoutes");
const gameRoutes = require("./routes/games");
const contactRoutes = require("./routes/contact");

const app = express();
app.use(express.json());
app.use(cors()); // in production, set origin specifically

// routes
app.use("/api/auth", authRoutes);
app.use("/api/plants", plantRoutes);
app.use("/api/symptoms", symptomRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/contact", contactRoutes);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> {
    console.log("MongoDB connected");
    app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
  })
  .catch(err => console.error("DB connection error:", err));
