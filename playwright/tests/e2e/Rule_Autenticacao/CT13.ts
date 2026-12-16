import { test, expect } from "@playwright/test";
import { SiteGutPlanner, NavbarContact } from "../../PageObject";

/*
    Scenario: CT13 - Validar navegação para tela publica de contato
    Given estou na tela principal de login de usuário
    When quando clico no text button "Entre em contato"
    Then será direcionado para tela de contato
*/

test("CT13 - Validar navegação para tela publica de contato", { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await page.locator(NavbarContact).click();
    await expect(page).toHaveURL(SiteGutPlanner+"contato")
});