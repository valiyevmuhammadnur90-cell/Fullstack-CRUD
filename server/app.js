import "dotenv/config";
import express from "express";
import { connectDB } from "./config/connectDB.js";

const DB_URI = process.env.DB_URI;
if (!DB_URI) {
  console.log("DB_URI not found from .env");
  process.exit(1);
}

const app = router();

app.use();
