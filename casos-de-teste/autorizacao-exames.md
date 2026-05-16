# Casos de Teste - Autorização de Exames

---

# CT-01 - Solicitação com sucesso

## Pré-condições
- Beneficiário ativo
- Exame coberto

## Passos
1. Acessar tela de autorização
2. Informar carteirinha
3. Selecionar exame
4. Informar data
5. Confirmar solicitação

## Resultado esperado
- Autorização realizada com sucesso

## Critérios de aceitação
- Registro salvo no banco de dados e devidamente apresentado na listagem em tela

---

# CT-02 - Beneficiário inativo

## Pré-condições
- Beneficiário inativo

## Passos
1. Acessar tela de autorização
2. Informar carteirinha
3. Selecionar exame
4. Informar data
5. Confirmar solicitação

## Resultado esperado
- Sistema deve impedir solicitação
- Mensagem:
  "Beneficiário inativo"

## Critérios de aceitação
- Que o registro não seja persistido no banco de dados e em tela