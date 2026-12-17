import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, RetornarPrincipal } from "../../PageObject"

/*
    Scenario: CT26 - Validar navegação de retorno para tela principal publica
    Given estou na tela de cadastro de usuário
    And visualizo função "Voltar para entrar"
    When clico neste textLink
    Then irá retornar para tela principal de login
*/

test("CT26 - Validar navegação de retorno para tela principal publica", { tag: "@Cadastro" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(RetornarPrincipal).click()
    await expect(page).toHaveURL(SiteGutPlanner);
});