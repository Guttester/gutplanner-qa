import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroSenha, CadastroConfirmarSenha, CadastroConfirmarSenhaError } from "../../PageObject"

/*
    Scenario: CT23 - Validar mensagem campo Confirmar senha com atributo diferente ao do campo Senha
    Given estou na tela de cadastro de usuário
    When clico e preencho o campo confirmar com senha 
            | "A12345678" |
    Then a mensagem "A confirmação não corresponde à senha." deve aparecer
*/

test("CT23 - Validar mensagem campo Confirmar senha com atributo diferente ao do campo Senha", { tag: "@Cadastro" },
async ({ page }) => {
    let senha= "A12345678"; let senhaConfirma= "A1234";
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroSenha).fill(senha);
    await page.locator(CadastroConfirmarSenha).fill(senhaConfirma);
    await page.locator(CadastroConfirmarSenha).blur();
    await expect(page.locator(CadastroConfirmarSenhaError)).toHaveText("A confirmação não corresponde à senha.")
});
