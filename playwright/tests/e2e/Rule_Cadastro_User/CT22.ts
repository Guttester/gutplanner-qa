import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroSenha, CadastroSenhaError } from "../../PageObject"

/*
    Scenario: CT22 - Validar mensagem campo senha com digitos inferior a 8 caracteres
    Given estou na tela de cadastro de usuário
    When clico e preencho o campo senha inferior a 8 caracteres com "A12345"
    Then a mensagem "A senha deve ter pelo menos 8 caracteres." deve aparecer
*/

test("CT22 - Validar mensagem campo senha com digitos inferior a 8 caracteres", { tag: "@Cadastro" },
async ({ page }) => {
    let senha= "A12345"
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroSenha).fill(senha);
    await page.locator(CadastroSenha).blur();
    await expect(page.locator(CadastroSenhaError)).toHaveText("A senha deve ter pelo menos 8 caracteres.");
});