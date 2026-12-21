import { test, expect } from "@playwright/test";
import { SiteGutPlanner, PrincipalEmail, PrincipalPassword, ButtonEntrar, ButtonLogout,
         OpenSeguranca, PerfilSenhaAtual, PerfilNovaSenha, PerfilConfirmarSenha,
         ButtonPerfilMostrarSenhas, ButtonPerfilLimparSenhas } from "../../PageObject";
import { LoginGutPlanner } from "../../components/01_Login.component";
import { AcessoPerfil } from "../../components/06-AcessoPerfil.component";

/*
    Scenario: CT66 - Validar limpar campos de alteração de senha
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user"
    And Acesso opções de usuário "Nickname"
    And clico em "Meu Perfil"
    When preencho os campos:
            | Senha Atual          |
            | Nova Senha           |
            | Confirmar nova senha |
    And clico no textLink "Mostrar Senhas"
    And clico no botão "Limpar"
    Then os campos de senha estão limpos
*/

test("CT66 - Validar limpar campos de alteração de senha", { tag: "@Perfil" },
async ({ page }) => {
    await page.goto(SiteGutPlanner);
    await LoginGutPlanner(page, PrincipalEmail, PrincipalPassword);
    await page.locator(ButtonEntrar).click();
    await expect(page).toHaveURL(/\/user$/);
    await AcessoPerfil(page);
    await page.locator(OpenSeguranca).click();

    const atual = page.locator(PerfilSenhaAtual);
    const nova = page.locator(PerfilNovaSenha);
    const confirmar = page.locator(PerfilConfirmarSenha);
    await atual.fill("AtualTeste123");
    await nova.fill("NovaTeste456");
    await confirmar.fill("NovaTeste456");

    await page.locator(ButtonPerfilMostrarSenhas).click();
    await expect(atual).toHaveValue("AtualTeste123");
    await expect(nova).toHaveValue("NovaTeste456");
    await expect(confirmar).toHaveValue("NovaTeste456");
    await page.locator(ButtonPerfilLimparSenhas).click();

    await expect(atual).toHaveValue("");
    await expect(nova).toHaveValue("");
    await expect(confirmar).toHaveValue("");
    await page.locator(ButtonLogout).click();
});
