import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

// Add item to cart
router.post("/", async (req, res) => {
    try {
        const cart = await Cart.create(req.body);
        res.status(201).json(cart);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all carts
router.get("/", async (req, res) => {
    try {
        const carts = await Cart.find().populate("items.productId");
        res.json(carts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete cart
router.delete("/:id", async (req, res) => {
    try {
        const cart = await Cart.findByIdAndDelete(req.params.id);
        if (!cart) return res.status(404).json({ message: "Cart not found" });
        res.json({ message: "Cart deleted" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
