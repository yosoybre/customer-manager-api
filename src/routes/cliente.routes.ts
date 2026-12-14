import { Router } from "express";
import * as controller from "../controllers/cliente.controller.js";

export const clienteRoutes = Router();

clienteRoutes.get("/", controller.listar);
clienteRoutes.get("/:id", controller.obtener);
clienteRoutes.post("/", controller.crear);
clienteRoutes.put("/:id", controller.actualizar);
clienteRoutes.delete("/:id", controller.eliminar);