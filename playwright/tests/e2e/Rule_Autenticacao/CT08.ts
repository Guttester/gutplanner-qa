import { test, expect } from "@playwright/test";
import { SiteGutPlanner, NavbarContact, NavbarGutPlanner } from "../../PageObject";

/*
    Scenario: CT08 - Validar navegação para tela principal publica "GutPlanner"
    Given estou na tela de "Contato" | "Docs"
    When quando clico na logo textlink button "GutPlanner"
    Then será direcionado para tela principal de usuário
*/

test('CT08 - Validar navegação para tela principal publica "GutPlanner"', { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(NavbarContact).click();
    await expect(page).toHaveURL(SiteGutPlanner+"contato");
    await page.locator(NavbarGutPlanner).click();
    await expect(page).toHaveURL(SiteGutPlanner);
});