import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { Prisma } from "../../generated/prisma/client.js";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({ mensaje: "Datos inválidos", errores: error.issues.map((i) => i.message) });
    return;
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      res.status(409).json({ mensaje: "Ya existe un cliente con ese email" });
      return;
    }
    if (error.code === "P2025") {
      res.status(404).json({ mensaje: "Cliente no encontrado" });
      return;
    }
  }

  if (error.type === "entity.parse.failed") {
    res.status(400).json({ mensaje: "El JSON está mal formado" });
    return;
  }

  console.error(error);
  res.status(500).json({ mensaje: "Error interno del servidor" });
};