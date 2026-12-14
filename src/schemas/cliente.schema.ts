import { z } from "zod";

const requerido = (campo: string) =>
  z.string({ error: `${campo} es requerido` }).trim().min(1, `${campo} es requerido`);

export const clienteSchema = z.object({
  nombre_completo: requerido("nombre_completo"),
  email: requerido("email").toLowerCase().pipe(z.email("El email no es válido")),
  telefono: z.string().trim().nullish().transform((valor) => valor || null),
  empresa: requerido("empresa"),
});

export const idSchema = z.coerce.number().int().positive();

export type ClienteInput = z.infer<typeof clienteSchema>;