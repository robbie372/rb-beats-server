import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { v4 as uuidv4 } from "uuid";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// TEST endpoint
app.get("/", (req, res) => {
  res.send("RB Beats Server Running...");
});

// === SIMULATED AIRTEL MONEY PAYMENT ===
app.post("/api/pay-airtel", (req, res) => {
  const { phone, amount, beatId } = req.body;

  if (!phone || !amount || !beatId) {
    return res.json({ success: false, message: "Missing payment data" });
  }

  // Fake transaction ID
  const transactionId = "AT-" + uuidv4().slice(0, 8);

  // Simulate successful payment
  return res.json({
    success: true,
    message: "Airtel Money payment processed",
    transactionId,
    amount,
    phone,
    beatId,
  });
});

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
