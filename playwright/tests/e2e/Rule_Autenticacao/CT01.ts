import { test, expect } from "@playwright/test";
import { Username, SiteGutPlanner, UsernameError } from "../../PageObject"

/*
    Scenario: CT01 - Validar campo de e-mail com formato válido
    Given estou na tela de login de usuário
    When preencho o campo de e-mail com "usuario@example.com"
    Then a mensagem "Informe um e-mail válido." não deve ser exibida
*/

test("CT01 - Validar campo de e-mail com formato válido", { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(Username).fill("usuario@example.com");

    await expect(page.locator(UsernameError)).not.toBeVisible();
});