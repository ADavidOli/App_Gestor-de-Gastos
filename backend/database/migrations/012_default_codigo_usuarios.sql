ALTER TABLE usuarios
ALTER COLUMN codigo
SET DEFAULT generar_codigo_usuarios();