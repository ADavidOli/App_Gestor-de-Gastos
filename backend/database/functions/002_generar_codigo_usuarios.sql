
CREATE OR REPLACE FUNCTION generar_codigo_usuarios()
RETURNS VARCHAR(20)
LANGUAGE plpgsql
AS $$
DECLARE
    numero BIGINT;
BEGIN
    numero := NEXTVAL('seq_usuarios');

    IF numero < 10000 THEN
        RETURN 'US' || LPAD(numero::TEXT, 4, '0');
    END IF;

    RETURN 'US' || numero::TEXT;
END;
$$;