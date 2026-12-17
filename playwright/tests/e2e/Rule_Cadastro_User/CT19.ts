import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroEmail, CadastroEmailError } from "../../PageObject"

/*
    Scenario: CT19 - Validar mensagem campo email vazio
    Given estou na tela de cadastro de usuário
    When clico no campo email e retiro foco
    Then a mensagem "Preencha e-mail" deve aparecer
*/

test("CT19 - Validar mensagem campo email vazio", { tag: "@Cadastro" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroEmail).fill("");
    await page.locator(CadastroEmail).blur();
    await expect(page.locator(CadastroEmailError)).toHaveText("Preencha e-mail.");
});