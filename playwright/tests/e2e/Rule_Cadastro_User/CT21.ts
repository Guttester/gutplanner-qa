import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroConfirmarSenha, CadastroConfirmarSenhaError } from "../../PageObject"

/*
    Scenario: CT21 - Validar mensagem campo Confirmar senha vazio
    Given estou na tela de cadastro de usuário
    When clico no campo confirmar senha e retiro foco
    Then a mensagem "Preencha confirmação da senha." não deve aparecer
*/

test("CT21 - Validar mensagem campo Confirmar senha vazio", { tag: "@Cadastro" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroConfirmarSenha).fill("");
    await page.locator(CadastroConfirmarSenha).blur();
    await expect(page.locator(CadastroConfirmarSenhaError)).toHaveText("Preencha confirmação da senha.");
});