import { test, expect, type Page } from "@playwright/test";
import { SiteGutPlanner, PrincipalEmail, PrincipalPassword, SecondPassword,
         ButtonEntrar, OpenSeguranca, PerfilSenhaAtual, PerfilNovaSenha,
         PerfilConfirmarSenha, ButtonPerfilAlterarSenha, PerfilSenhaFeedback } from "../../PageObject";
import { LoginGutPlanner } from "../../components/01_Login.component";
import { AcessoPerfil } from "../../components/06-AcessoPerfil.component";

/*
    Scenario: CT64 - Validar alteração de senha
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user"
    And Acesso opções de usuário "Nickname"
    And clico em "Meu Perfil"
    And expando "Segurança e Senha"
    When preencho os campos:
            | Senha Atual          |
            | Nova Senha           |
            | Confirmar nova senha |
    And clico no button "Alterar senha"
    Then deverá alterar senha
    And não poderá exibir "A nova senha deve ter pelo menos 8 caracteres."
    And não poderá exibir "A confirmação não corresponde à nova senha."
*/

async function abrirSeguranca(page: Page, senha: string) {
    await page.goto(SiteGutPlanner);
    await LoginGutPlanner(page, PrincipalEmail, senha);
    await page.locator(ButtonEntrar).click();
    await expect(page).toHaveURL(/\/user$/);
    await AcessoPerfil(page);
    await page.locator(OpenSeguranca).click();
}

async function alterarSenha(page: Page, atual: string, nova: string) {
    await page.locator(PerfilSenhaAtual).fill(atual);
    await page.locator(PerfilNovaSenha).fill(nova);
    await page.locator(PerfilConfirmarSenha).fill(nova);
    const resposta = page.waitForResponse(r =>
        r.url().endsWith("/auth/password") && r.request().method() === "PUT"
    );
    await page.locator(ButtonPerfilAlterarSenha).click();
    expect((await resposta).status()).toBe(204);
}

test("CT64 - Validar alteração de senha", { tag: "@Perfil" },
async ({ page }) => {
    // Execute com --workers=1 porque os navegadores usam a mesma conta.
    test.setTimeout(90_000);

    await abrirSeguranca(page, PrincipalPassword);
    await alterarSenha(page, PrincipalPassword, SecondPassword);
    try {
        const feedback = page.locator(PerfilSenhaFeedback);
        await expect(feedback).toHaveText("Senha alterada com sucesso.");
        await expect(feedback).not.toContainText("A nova senha deve ter pelo menos 8 caracteres.");
        await expect(feedback).not.toContainText("A confirmação não corresponde à nova senha.");
    } finally {
        // O novo login confirma a troca e permite restaurar a senha original.
        await abrirSeguranca(page, SecondPassword);
        await alterarSenha(page, SecondPassword, PrincipalPassword);
        await expect(page.locator(PerfilSenhaFeedback)).toHaveText("Senha alterada com sucesso.");
    }
});
