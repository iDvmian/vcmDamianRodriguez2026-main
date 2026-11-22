import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

/**
 * Alcance del Decano: solo ve la información de su propia facultad.
 * Devuelve el id de esa facultad; -1 si el decano no tiene facultad asignada (no ve nada);
 * y null si el usuario no es Decano (esta regla no le aplica).
 */
export async function facultadDelDecano(
  prisma: PrismaService,
  user: { id: number; rol: string },
): Promise<number | null> {
  if (user.rol !== Role.DECANO) return null;
  const u = await prisma.user.findUnique({ where: { id: user.id }, select: { facultadId: true } });
  return u?.facultadId ?? -1;
}

/**
 * Alcance del Plan de Desarrollo Estratégico: solo el Administrador y el Director de VCM ven los planes
 * de todas las facultades. Los demás perfiles ven únicamente los de su facultad (la asignada al usuario
 * o, si no tiene, la de su carrera).
 * Devuelve null si el usuario ve todas las facultades; -1 si no tiene facultad asignada (no ve nada).
 */
export async function facultadDePlanVisible(
  prisma: PrismaService,
  user: { id: number; rol: string },
): Promise<number | null> {
  if (user.rol === Role.ADMIN || user.rol === Role.DIRECTOR_VCM) return null;
  const u = await prisma.user.findUnique({
    where: { id: user.id },
    select: { facultadId: true, carrera: { select: { facultadId: true } } },
  });
  return u?.facultadId ?? u?.carrera?.facultadId ?? -1;
}
