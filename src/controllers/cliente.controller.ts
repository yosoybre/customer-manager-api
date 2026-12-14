import type { Request, Response } from "express";
import { clienteSchema, idSchema } from "../schemas/cliente.schema.js";
import * as service from "../services/cliente.service.js";

export const listar = async (_req: Request, res: Response) => {
  res.json(await service.listar());
};

export const obtener = async (req: Request, res: Response) => {
  const cliente = await service.obtener(idSchema.parse(req.params.id));
  if (!cliente) {
    res.status(404).json({ mensaje: "Cliente no encontrado" });
    return;
  }
  res.json(cliente);
};

export const crear = async (req: Request, res: Response) => {
  const data = clienteSchema.parse(req.body);
  res.status(201).json(await service.crear(data));
};

export const actualizar = async (req: Request, res: Response) => {
  const id = idSchema.parse(req.params.id);
  const data = clienteSchema.parse(req.body);
  res.json(await service.actualizar(id, data));
};

export const eliminar = async (req: Request, res: Response) => {
  await service.eliminar(idSchema.parse(req.params.id));
  res.status(200).json({ mensaje: "Cliente eliminado correctamente" });
};