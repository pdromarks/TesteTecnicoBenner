-- Estrutura considerada:

-- BENEFICIARIOS
-- id
-- nome
-- status

-- COBERTURAS
-- id
-- beneficiario_id
-- procedimento

-- AUTORIZACOES
-- id
-- beneficiario_id
-- tipo_exame
-- data_autorizacao


-- 1. Beneficiários ativos

SELECT *
FROM BENEFICIARIOS
WHERE status = 'ATIVO';

-- 2. Beneficiários sem cobertura de hemograma

SELECT b.id, b.nome
FROM BENEFICIARIOS b
WHERE b.status = 'ATIVO'
AND NOT EXISTS (
    SELECT 1
    FROM COBERTURAS c
    WHERE c.beneficiario_id = b.id
    AND c.procedimento = 'EXAME_HEMOGRAMA'
);

-- 3. Total de autorizações por exame

SELECT tipo_exame,
       COUNT(*) AS total_autorizacoes
FROM AUTORIZACOES
WHERE data_autorizacao
BETWEEN '2026-01-01' AND '2026-01-31'
GROUP BY tipo_exame;