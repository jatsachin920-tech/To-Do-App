import mongoose from "mongoose"
import dotenv from "dotenv"  
dotenv.config()       

const DB_URL = process.env.ATLASDB_URL;
mongoose.connect(DB_URL)
  .then(() => console.log("MongoDB Connected Successfully! ✅"))
  .catch((err) => console.log("Connection Error: ❌", err));
  