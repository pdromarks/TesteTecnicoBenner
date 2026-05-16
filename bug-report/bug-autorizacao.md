# Bug Report - Falha ao salvar autorização

## Descrição
Erro intermitente ao salvar autorização após atualização do módulo

---

## Contexto
Durante a validação do card 241, foi possível identificar falhas esporádicas ao salvar autorizações.

---

## Passos para reproduzir
1. Acessar módulo de autorização
2. Informar dados válidos
3. Confirmar solicitação
4. Repetir processo múltiplas vezes

---

## Resultado atual
- Erro 500 intermitente
- Solicitação não persistida

---

## Resultado esperado
- Autorização salva corretamente

---

## Severidade
Alta

---

## Prioridade
Alta

---

## Ambiente
- Homologação

---

## Logs

```txt
NullPointerException at AuthorizationService.save()
```

---