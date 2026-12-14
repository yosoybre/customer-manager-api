import "dotenv/config";
import cors from "cors";
import express from "express";
import { errorHandler } from "./middlewares/error-handler.js";
import { clienteRoutes } from "./routes/cliente.routes.js";

const app = express();
const port = Number(process.env.PORT) || 3000;

// Solo el front de Angular puede llamar a la API desde el navegador
app.use(cors({ origin: "http://localhost:4200" }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/clientes", clienteRoutes);
app.use(errorHandler); 

app.listen(port, () => {
  console.log(`API en http://localhost:${port}`);
});