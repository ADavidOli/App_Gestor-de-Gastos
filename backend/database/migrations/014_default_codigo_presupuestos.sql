ALTER TABLE presupuestos
ALTER COLUMN codigo
SET DEFAULT generar_codigo_presupuestos();