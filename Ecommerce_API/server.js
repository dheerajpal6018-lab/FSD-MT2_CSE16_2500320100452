import express from "express";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
const app = express();

app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("E-Commerce API is Running");
});

app.use("/api/products", productRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});