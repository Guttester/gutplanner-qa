import { test, expect } from "@playwright/test";
import { SiteGutPlanner, Password, PasswordError } from "../../PageObject"

/*
    Scenario: CT04 - Validar campo com senha vazia.
    Given estou na tela principal de login de usuário
    When clico no campo e retiro foco dele
    Then deve mostrar a mensagem "Informe sua senha."
*/

test("CT04 - Validar campo com senha vazia.", { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(Password).fill("");
    await page.locator(Password).blur();

    await expect( page.locator(PasswordError)).toHaveText("Informe sua senha.");
});