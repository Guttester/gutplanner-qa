import { test, expect } from "@playwright/test";
import { SiteGutPlanner, CriarConta, CadastroSenha, CadastroConfirmarSenha, CadastroConfirmarSenhaError,
         MostrarOcultarSenha } from "../../PageObject"

/*
    Scenario: CT24 - Validar mostrar senha
    Given estou na tela de cadastro de usuário
    And visualizo função "mostrar senhas"
    When clico no textLink mostrar senhas
    Then os campos "senha" e "confirmar senha", em que estão inseridos valores será exibidos
*/

test("CT24 - Validar mostrar senha", { tag: "@Cadastro" },
async ({ page, browserName  }) => {
    let senha = "A12345678"; let senhaConfirma = "A12345678";
    await page.goto(SiteGutPlanner);
    await page.locator(CriarConta).click();
    await page.locator(CadastroSenha).fill(senha);
    await page.locator(CadastroConfirmarSenha).fill(senhaConfirma);
    await expect(page.locator(CadastroSenha)).toHaveAttribute("type", "password");
    await expect(page.locator(CadastroConfirmarSenha)).toHaveAttribute("type", "password");
    
    await page.locator(MostrarOcultarSenha).click();
    await expect(page.locator(CadastroSenha)).toHaveAttribute("type", "text");
    await expect(page.locator(CadastroConfirmarSenha)).toHaveAttribute("type", "text");
});