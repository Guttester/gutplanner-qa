import { test, expect } from "@playwright/test";
import { SiteGutPlanner, Password } from "../../PageObject"

/*
    Scenario: CT02 - Validar campo de senha com atributo valido
    Given estou na tela principal de login de usuário
    When preencho o campo de senha com algum atributo
    Then a mensagem "Informe sua senha." não deve ser exibida
*/

test("CT02 - Validar campo de senha com atributo valido", { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(Password).fill("12345678");

    await expect(page.getByText("Informe sua senha.", { exact: true })).not.toBeVisible();
});