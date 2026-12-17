import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroSenha, CadastroConfirmarSenha, CadastroConfirmarSenhaError,
         MostrarOcultarSenha } from "../../PageObject"

/*
    Scenario: CT25 - Validar ocultar senha.
    Given estou na tela de cadastro de usuário
    And clico no button mostra senhas
    And visualizo função "Ocultar senhas"
    When clico neste textLink
    Then os campos "senha" e "confirmar senha", em que estão inseridos valores, serão ocultados
*/

test("CT25 - Validar ocultar senha.", { tag: "@Cadastro" },
async ({ page }) => {
    let senha = "A12345678";
    let senhaConfirma = senha;

    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroSenha).fill(senha);
    await page.locator(CadastroConfirmarSenha).fill(senhaConfirma);
    await page.locator(CadastroConfirmarSenha).blur();

    await page.locator(MostrarOcultarSenha).click();

    await expect(page.locator(CadastroSenha)).toHaveAttribute("type", "text");
    await expect(page.locator(CadastroConfirmarSenha)).toHaveAttribute("type", "text");

    await page.locator(MostrarOcultarSenha).click();

    await expect(page.locator(CadastroSenha)).toHaveAttribute("type", "password");
    await expect(page.locator(CadastroConfirmarSenha)).toHaveAttribute("type", "password");
});