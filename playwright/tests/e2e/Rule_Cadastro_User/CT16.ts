import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroSenha, CadastroSenhaError } from "../../PageObject"

/*
    Scenario: CT16 - Validar campo senha com um atributo superior a 8 caracteres
    Given estou na tela de cadastro de usuário
    When clico e preencho o campo senha com "A12345678"
    Then a mensagem "Preencha senha" não deve aparecer
*/

test("CT16 - Validar campo senha com um atributo superior a 8 caracteres", { tag: "@Cadastro" },
async ({ page }) => {
    let senha= "A12345678"; 
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroSenha).fill(senha);
    await expect(page.locator(CadastroSenhaError)).not.toBeVisible();
});