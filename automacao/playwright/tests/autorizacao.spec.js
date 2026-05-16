import { test } from '@playwright/test';

import { AutorizacaoPage }
  from '../pages/AutorizacaoPage';

import {
  beneficiarioAtivo,
  beneficiarioInativo
} from '../fixtures/autorizacaoData';

test.describe('Autorização de exames', () => {

  test(
    'deve autorizar exame com sucesso',
    async ({ page }) => {

      const autorizacaoPage =
        new AutorizacaoPage(page);

      await autorizacaoPage.acessarSistema();

      await autorizacaoPage.solicitarAutorizacao(
        beneficiarioAtivo
      );

      await autorizacaoPage.validarMensagemSucesso(
        'Autorização realizada'
      );

    }
  );

  test(
    'não deve autorizar beneficiário inativo',
    async ({ page }) => {

      const autorizacaoPage =
        new AutorizacaoPage(page);

      await autorizacaoPage.acessarSistema();

      await autorizacaoPage.solicitarAutorizacao(
        beneficiarioInativo
      );

      await autorizacaoPage.validarMensagemErro(
        'Beneficiário inativo'
      );

    }
  );

});