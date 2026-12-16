import { test, expect } from "@playwright/test";
import { SiteGutPlanner, NavbarDocs } from "../../PageObject";

/*
    Scenario: CT12 - Validar navegação para tela publica de documentação
    Given estou na tela principal de login de usuário
    When quando clico no textlink button "Docs"
    Then será direcinado para rota de documentação "swagger"
*/

test("CT12 - Validar navegação para tela publica de documentação", { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(NavbarDocs).click();
    await expect(page).toHaveURL(SiteGutPlanner+"docs");
});