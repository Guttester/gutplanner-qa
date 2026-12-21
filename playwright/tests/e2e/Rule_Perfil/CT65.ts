import { test, expect } from "@playwright/test";
import { SiteGutPlanner, PrincipalEmail, PrincipalPassword, ButtonEntrar, ButtonLogout,
         OpenSeguranca, PerfilSenhaAtual, PerfilNovaSenha, PerfilConfirmarSenha,
         ButtonPerfilMostrarSenhas } from "../../PageObject";
import { LoginGutPlanner } from "../../components/01_Login.component";
import { AcessoPerfil } from "../../components/06-AcessoPerfil.component";

/*
    Scenario: CT65 - Validar textlink mostrar senhas
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user"
    And Acesso opções de usuário "Nickname"
    And clico em "Meu Perfil"
    And expando "Segurança e Senha"
    When preencho os campos:
            | Senha Atual          |
            | Nova Senha           |
            | Confirmar nova senha |
    And clico no textLink "Mostrar Senhas"
    Then os campos de alteração de senha será exposto ao usuário os valores inseridos
*/

test("CT65 - Validar textlink mostrar senhas", { tag: "@Perfil" },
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

    await expect(atual).toHaveAttribute("type", "password");
    await expect(nova).toHaveAttribute("type", "password");
    await expect(confirmar).toHaveAttribute("type", "password");
    await page.locator(ButtonPerfilMostrarSenhas).click();

    await expect(atual).toHaveAttribute("type", "text");
    await expect(nova).toHaveAttribute("type", "text");
    await expect(confirmar).toHaveAttribute("type", "text");
    await expect(atual).toHaveValue("AtualTeste123");
    await expect(nova).toHaveValue("NovaTeste456");
    await expect(confirmar).toHaveValue("NovaTeste456");
    await page.locator(ButtonLogout).click();
});
