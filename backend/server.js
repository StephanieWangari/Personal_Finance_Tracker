const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect("mongodb+srv://stephaniewangari57_db_user:IaqfdhMNru9r8d5s@cluster0.pexlz9r.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


const transactionRoutes = require("./routes/transactions");
app.use("/api/transactions", transactionRoutes);


app.listen(5000, () => {
  console.log("Server running on port 5000");
});