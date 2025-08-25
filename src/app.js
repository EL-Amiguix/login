import express from "express";
import authRoutes from "./routes/auth.routes.js"; // 👈 importa las rutas

const app = express();

// Middlewares
app.use(express.json());

// Rutas principales
app.use("/api/auth", authRoutes); // 👈 monta las rutas de autenticación

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("🚀 API funcionando correctamente");
});

export default app;
