import { test, expect } from "@playwright/test";
import { SiteGutPlanner, ButtonEntrar, UsernameError, PasswordError } from "../../PageObject";
import { LoginGutPlanner } from "../../components/01_Login.component";

/*
    Scenario: CT07 - Validar login com usuário com campo vazio
    Given estou na tela principal de login de usuário
    And digito minhas credenciais de email e senha
    When quando clico na button "entrar"
    Then será direcionado para tela principal de usuário
*/

test("CT07 - Validar login com usuário com campo vazio", { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await LoginGutPlanner(page,"","");
    await page.locator(ButtonEntrar).click()

    await expect(page.locator(UsernameError)).toHaveText("Informe um e-mail válido.");
    await expect(page.locator(PasswordError)).toHaveText("Informe sua senha.");
    await expect(page).toHaveURL(SiteGutPlanner);
});