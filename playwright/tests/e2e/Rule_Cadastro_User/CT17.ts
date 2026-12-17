import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroSenha, CadastroConfirmarSenha, CadastroConfirmarSenhaError } from "../../PageObject"

/*
    Scenario: CT17 - Validar campo comfirmar senha com atributo identico ao campo senha
    Given estou na tela de cadastro de usuário
    And clico e preencho o campo senha com "A12345678"
    When preencho o campo Confirmar senha com "A12345678"
    Then a mensagem "A confirmação não corresponde à senha." não deve aparecer
*/

test("CT17 - Validar campo comfirmar senha com atributo identico ao campo senha", { tag: "@Cadastro" },
async ({ page }) => {
    let senha= "A12345678"; let senhaConfirma= "A12345678";
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroSenha).fill(senha);
    await page.locator(CadastroConfirmarSenha).fill(senhaConfirma);
    await expect(page.locator(CadastroConfirmarSenhaError)).not.toBeVisible();
});