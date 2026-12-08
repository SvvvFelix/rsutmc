
import "dotenv/config";
import express from "express";
import cors from "cors";
import r_route from "./routes/r_route.js";

const app = express();

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET belum dikonfigurasi");
}

if (!process.env.JWT_EXPIRES) {
  throw new Error("JWT_EXPIRES belum dikonfigurasi");
}

const allowedOrigins = [
  "http://localhost:5173",
  "http://192.168.1.200:5173",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

app.use("/api", r_route);

app.get("/", (req, res) => {
  res.send("Server Running");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at port: ${PORT}`);
});
