
CREATE OR REPLACE FUNCTION generar_codigo_gastos()
RETURNS VARCHAR(20)
LANGUAGE plpgsql
AS $$
DECLARE
    numero BIGINT;
BEGIN
    numero := NEXTVAL('seq_gastos');

    IF numero < 10000 THEN
        RETURN 'GA' || LPAD(numero::TEXT, 4, '0');
    END IF;

    RETURN 'GA' || numero::TEXT;
END;
$$;