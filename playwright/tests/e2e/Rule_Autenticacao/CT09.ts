import { test, expect } from "@playwright/test";
import { SiteGutPlanner, NavbarGuttester } from "../../PageObject";

/*
    Scenario: CT09 - Validar navegação para site portifolio externo
    Given estou na tela principal de login de usuário
    When quando clico no textlink button "GuTester"
    Then será direcinado para site hub www.guttester.io
*/

test("CT09 - Validar navegação para site portifolio externo", { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    const [novaAba] = await Promise.all([
        page.waitForEvent("popup"),
        page.locator(NavbarGuttester).click()
    ]);
    await expect(novaAba).toHaveURL("https://guttester.io/");
});