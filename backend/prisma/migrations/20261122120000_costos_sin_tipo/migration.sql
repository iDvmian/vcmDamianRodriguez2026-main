-- Los costos de un proyecto ya no distinguen ingreso o gasto: cada línea es solo un costo.
-- Los aportes (INGRESO) no eran costos, por lo que se eliminan antes de quitar la columna.
DELETE FROM `CostoProyecto` WHERE `tipo` = 'INGRESO';

-- AlterTable
ALTER TABLE `CostoProyecto` DROP COLUMN `tipo`;
