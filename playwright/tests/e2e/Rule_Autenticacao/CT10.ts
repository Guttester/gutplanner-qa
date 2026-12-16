import { test, expect } from "@playwright/test";
import { SiteGutPlanner, NavbarGithub } from "../../PageObject";

/*
    Scenario: CT10 - Validar navegação para site de perfil github
    Given estou na tela principal de login de usuário
    When quando clico no button com icone do github
    Then será direcinado para site do github com o perfil "GutTester"
*/

test("CT10 - Validar navegação para site de perfil github", { tag: "@Autenticacao" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    const [novaAba] = await Promise.all([
        page.waitForEvent("popup"),
        page.locator(NavbarGithub).click()
    ]);
    await expect(novaAba).toHaveURL("https://github.com/Guttester");
});

