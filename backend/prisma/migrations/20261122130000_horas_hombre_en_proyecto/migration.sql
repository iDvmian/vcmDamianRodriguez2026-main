-- Las horas hombre pasan del planteamiento (estimación) al proyecto (ejecución).
ALTER TABLE `Proyecto` ADD COLUMN `horasHombre` INTEGER NULL;

-- Se conservan los valores que ya tenían los proyectos existentes.
UPDATE `Proyecto` pr
JOIN `Planteamiento` pl ON pl.`id` = pr.`planteamientoId`
SET pr.`horasHombre` = pl.`horasHombre`;

-- El planteamiento ahora estima cuántos alumnos participarán.
ALTER TABLE `Planteamiento` ADD COLUMN `alumnosEstimados` INTEGER NULL;
ALTER TABLE `Planteamiento` DROP COLUMN `horasHombre`;
