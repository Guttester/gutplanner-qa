import { test, expect } from "@playwright/test";
import { SiteGutPlanner, NavbarLinkedin } from "../../PageObject";

/*
    Scenario: CT11 - Validar navegação para site de perfil Linkedin
    Given estou na tela principal de login de usuário
    When quando clico no button com icone do Linkedin
    Then será direcinado para site do linkedin com o perfil "Augusto Henrique"
*/

test("CT11 - Validar navegação para site de perfil Linkedin", { tag: "@Autenticacao" },
async ({ page }) => {
    const url = "https://www.linkedin.com/in/augusto-henrique-55b749236/";
    await page.goto(SiteGutPlanner);
    await expect(page.locator(NavbarLinkedin)).toHaveAttribute("href", url);
});

