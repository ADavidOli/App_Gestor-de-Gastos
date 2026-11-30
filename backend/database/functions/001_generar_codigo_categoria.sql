
CREATE OR REPLACE FUNCTION generar_codigo_categoria()
RETURNS VARCHAR(20)
LANGUAGE plpgsql
AS $$
DECLARE
    numero BIGINT;
BEGIN
    numero := NEXTVAL('seq_categorias');

    IF numero < 10000 THEN
        RETURN 'CA' || LPAD(numero::TEXT, 4, '0');
    END IF;

    RETURN 'CA' || numero::TEXT;
END;
$$;