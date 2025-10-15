import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// POST route for creating checkout session
router.post("/create-checkout-session", async (req, res) => {
  try {
    const { items } = req.body; // items = [{name, price, quantity}]
    
    if (!items || !items.length) {
      return res.status(400).json({ error: "No items to checkout" });
    }

    const line_items = items.map(item => ({
      price_data: {
        currency: "usd",
        product_data: { name: item.name },
        unit_amount: item.price * 100, // price in cents
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: "http://localhost:5000/payment-success",
      cancel_url: "http://localhost:5000/payment-cancel",
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe Error:", err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

export default router;
