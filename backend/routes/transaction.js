import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

// ===============================
// KONEKSI SUPABASE
// ===============================
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// ===============================
// GET DATA DONASI
// ===============================
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("donations")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ===============================
// INSERT DATA DONASI
// ===============================
router.post("/", async (req, res) => {
  try {
    const { donor_address, amount_eth, tx_hash } = req.body;

    if (!donor_address || !amount_eth || !tx_hash) {
      return res.status(400).json({
        success: false,
        message: "Data tidak lengkap"
      });
    }

    const { error } = await supabase
      .from("donations")
      .insert([
        {
          donor_address,
          amount_eth,
          tx_hash
        }
      ]);

    if (error) throw error;

    res.json({
      success: true,
      message: "Donasi berhasil disimpan"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
