import { test, expect } from "@playwright/test";
import { SiteGutPlanner, ButtonEntrar, Notificacoes } from "../../PageObject";
import { LoginGutPlanner } from "../../components/01_Login.component";

/*
    Scenario: CT06 - Validar login com usuário não cadastrado
    Given estou na tela principal de login de usuário
    And digito minhas credenciais de email e senha
    When quando clico na button "entrar"
    Then não irá permitir entrar no sistema
*/

test("CT06 - Validar login com usuário não cadastrado", { tag: "@Autenticacao" },
async ({ page }) => {
    let email= "testando@hotmail.com";
    let senha= "12345678"
    await page.goto(SiteGutPlanner);
    await LoginGutPlanner(page,email,senha);
    await page.locator(ButtonEntrar).click();

    await expect(page.locator(Notificacoes)).toHaveText("Erro");
});