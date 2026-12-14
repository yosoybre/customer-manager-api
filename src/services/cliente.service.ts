import { prisma } from "../lib/prisma.js";
import type { ClienteInput } from "../schemas/cliente.schema.js";

export const listar = () => prisma.cliente.findMany({ orderBy: { id: "asc" } });

export const obtener = (id: number) => prisma.cliente.findUnique({ where: { id } });

export const crear = (data: ClienteInput) => prisma.cliente.create({ data });

export const actualizar = (id: number, data: ClienteInput) =>
  prisma.cliente.update({ where: { id }, data });

export const eliminar = (id: number) => prisma.cliente.delete({ where: { id } });