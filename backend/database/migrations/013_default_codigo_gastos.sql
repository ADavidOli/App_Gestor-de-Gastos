ALTER TABLE gastos
ALTER COLUMN codigo
SET DEFAULT generar_codigo_gastos();