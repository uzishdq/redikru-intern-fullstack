import express, { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRouter from "./route/auth.route";
import productRouter from "./route/product.route";

dotenv.config({
  quiet: true,
});

const app = express();
const PORT = process.env.PORT || 8888;

// CORS agar menerima dari client (Vite)
app.use(
  cors({
    origin: "http://localhost:5173", // host client
    credentials: true, // jika kirim cookie atau Authorization
  })
);

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/products", productRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("Server is Running !");
});

app.listen(PORT, () => {
  console.log(`Running on PORT : ${PORT}`);
});
