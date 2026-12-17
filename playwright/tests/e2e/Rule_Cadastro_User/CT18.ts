import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroName, CadastroNameError } from "../../PageObject"

/*
    Scenario: CT18 - Validar mensagem campo nome vazio
    Given estou na tela de cadastro de usuário
    When clico no campo nome e retiro foco
    Then a mensagem "Preencha nome" deve aparecer
*/

test("CT18 - Validar mensagem campo nome vazio", { tag: "@Cadastro" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroName).fill("");
    await page.locator(CadastroName).blur();
    await expect(page.locator(CadastroNameError)).toHaveText("Preencha nome.");
});