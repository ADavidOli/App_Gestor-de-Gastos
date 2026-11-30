
CREATE OR REPLACE FUNCTION generar_codigo_presupuestos()
RETURNS VARCHAR(20)
LANGUAGE plpgsql
AS $$
DECLARE
    numero BIGINT;
BEGIN
    numero := NEXTVAL('seq_presupuestos');

    IF numero < 10000 THEN
        RETURN 'PR' || LPAD(numero::TEXT, 4, '0');
    END IF;

    RETURN 'PR' || numero::TEXT;
END;
$$;