import { test, expect } from "@playwright/test";
import { SiteGutPlanner,CriarConta, CadastroEmail, CadastroEmailError } from "../../PageObject"

/*
    Scenario: CT15 - Validar campo de e-mail com formato válido
    Given estou na tela de cadastro de usuário
    When preencho o campo de e-mail com "usuario@example.com"
    Then a mensagem "Preencha e-mail." não deve ser exibida
*/

test("CT15 - Validar campo de e-mail com formato válido", { tag: "@Cadastro" },
async ({ page }) => {
    let email= "gutplanner@hotmail.com"
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroEmail).fill(email);
    await expect(page.locator(CadastroEmailError)).not.toBeVisible();
});