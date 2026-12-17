import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroSenha, CadastroSenhaError } from "../../PageObject"

/*
    Scenario: CT20 - Validar mensagem campo senha vazio
    Given estou na tela de cadastro de usuário
    When clico no campo senha e retiro foco
    Then a mensagem "Preencha senha" deve aparecer
*/

test("CT20 - Validar mensagem campo senha vazio", { tag: "@Cadastro" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroSenha).fill("");
    await page.locator(CadastroSenha).blur();
    await expect(page.locator(CadastroSenhaError)).toHaveText("Preencha senha.");
});