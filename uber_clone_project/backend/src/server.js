import "dotenv/config";
import express from "express";
import cors from "cors";
import { supabaseAdmin } from "./supabase.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

async function requireUser(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Sign in first." });

  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data.user) return res.status(401).json({ error: "Invalid or expired session." });

  req.user = data.user;
  next();
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "uber-clone-api" });
});

app.post("/api/rides", requireUser, async (req, res) => {
  const { pickup, dropoff, ride_type } = req.body;
  if (!pickup?.trim() || !dropoff?.trim()) {
    return res.status(400).json({ error: "Pickup and drop-off are required." });
  }
  const allowedTypes = ["Economy", "Comfort", "XL"];
  if (!allowedTypes.includes(ride_type)) {
    return res.status(400).json({ error: "Choose a valid ride type." });
  }

  const { data, error } = await supabaseAdmin
    .from("rides")
    .insert({
      rider_id: req.user.id,
      pickup: pickup.trim(),
      dropoff: dropoff.trim(),
      ride_type,
      status: "requested"
    })
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ ride: data });
});

app.get("/api/rides", requireUser, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from("rides")
    .select("*")
    .eq("rider_id", req.user.id)
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json({ rides: data });
});

app.patch("/api/rides/:id/cancel", requireUser, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from("rides")
    .update({ status: "cancelled" })
    .eq("id", req.params.id)
    .eq("rider_id", req.user.id)
    .eq("status", "requested")
    .select()
    .maybeSingle();

  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: "Ride not found or can no longer be cancelled." });
  res.json({ ride: data });
});

app.listen(port, () => console.log(`API running at http://localhost:${port}`));
