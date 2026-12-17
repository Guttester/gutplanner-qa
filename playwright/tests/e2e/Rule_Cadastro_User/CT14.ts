import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroName, CadastroNameError } from "../../PageObject"

/*
    Scenario: CT14 - Validar campo nome com um atributo valido
    Given estou na tela de cadastro de usuário
    When clico e preencho o campo nome com "Algum nome"
    Then a mensagem "Preencha nome" não deve aparecer
*/

test("CT14 - Validar campo nome com um atributo valido", { tag: "@Cadastro" },
async ({ page }) => {
    let nome= "Gutplanner"
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroName).fill(nome);
    await expect(page.locator(CadastroNameError)).not.toBeVisible();
});