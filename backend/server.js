import dotenv from "dotenv";
dotenv.config(); // 

import express from "express";
import cors from "cors";
import transactionRoutes from "./routes/transaction.js";

const app = express();
app.use(cors());
app.use(express.json());

// test server
app.get("/", (req, res) => {
  res.send("Backend jalan dan Supabase siap");
});

// routes
app.use("/api/transactions", transactionRoutes);

// run server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running di http://localhost:${PORT}`);
});
