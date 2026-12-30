import express from "express";
import colors from "colors";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoute.js";
import productRoutes from "./routes/productRoute.js";
import orderRoutes from "./routes/orderRoute.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

//routes
app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);
console.log("ORDER ROUTES MOUNTED");
app.use("/api/order", orderRoutes);

app.get("/", (req, res) => {
  res.send("<h1>Welcome to my app..</h1>");
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`.bgCyan);
});
