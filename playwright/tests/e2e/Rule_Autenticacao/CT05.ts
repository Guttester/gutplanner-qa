import { test, expect } from "@playwright/test";
import { SiteGutPlanner, ButtonEntrar } from "../../PageObject";
import { LoginGutPlanner } from "../../components/01_Login.component";

/*
    Scenario: CT05 - Validar login com usuário já cadastrado
    Given estou na tela principal de login de usuário
    And digito minhas credenciais de email e senha
    When quando clico na button "entrar"
    Then será direcionado para tela principal de usuário
*/

test("CT05 - Validar login com credenciais válidas", { tag: "@Autenticacao" }, 
async ({ page }) => {
    let email= "tester@hotmail.com";
    let senha= "gutester123"
    await page.goto(SiteGutPlanner);
    await LoginGutPlanner(page, email, senha);
    await page.locator(ButtonEntrar).click();

    await expect(page).toHaveURL(/\/user/);
});