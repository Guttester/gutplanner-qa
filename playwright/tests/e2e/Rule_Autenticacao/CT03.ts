import { test, expect } from "@playwright/test";
import { SiteGutPlanner, Username, UsernameError } from "../../PageObject"

/*
    Scenario: CT03 - Validar campo de e-mail com formato inválido
    Given estou na tela principal de login de usuário
    When preencho o campo de e-mail com: 
            | usuarioexample.com |
            | Vazio              |
    Then deve mostrar a mensagem "Informe um e-mail válido."
*/

test("CT03 - Validar campo de e-mail com formato inválido", { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);

    const emails = ["usuarioexample.com", ""];
    for (const email of emails) {
        await page.locator(Username).fill(email);
        await page.locator(Username).blur();

        await expect(page.locator(UsernameError)).toHaveText("Informe um e-mail válido.");
    } 
});