import { expect } from '@playwright/test';

export class AutorizacaoPage {

  constructor(page) {
    this.page = page;

    // Seletores
    this.inputCarteirinha = '#carteirinha';
    this.selectExame = '#exame';
    this.inputData = '#data';
    this.botaoSolicitar = '#btnSolicitar';

    this.mensagemSucesso = '.success';
    this.mensagemErro = '.error';
  }

  async acessarSistema() {
    await this.page.goto('https://sistema-saude.com');
  }

  async preencherCarteirinha(carteirinha) {
    await this.page.fill(
      this.inputCarteirinha,
      carteirinha
    );
  }

  async selecionarExame(exame) {
    await this.page.selectOption(
      this.selectExame,
      exame
    );
  }

  async preencherData(data) {
    await this.page.fill(
      this.inputData,
      data
    );
  }

  async clicarSolicitar() {
    await this.page.click(
      this.botaoSolicitar
    );
  }

  async solicitarAutorizacao({
    carteirinha,
    exame,
    data
  }) {

    await this.preencherCarteirinha(
      carteirinha
    );

    if (exame) {
      await this.selecionarExame(exame);
    }

    if (data) {
      await this.preencherData(data);
    }

    await this.clicarSolicitar();
  }

  async validarMensagemSucesso(texto) {
    await expect(
      this.page.locator(this.mensagemSucesso)
    ).toContainText(texto);
  }

  async validarMensagemErro(texto) {
    await expect(
      this.page.locator(this.mensagemErro)
    ).toContainText(texto);
  }

}