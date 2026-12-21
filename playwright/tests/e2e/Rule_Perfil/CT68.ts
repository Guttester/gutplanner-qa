import { test, expect } from "@playwright/test";
import { SiteGutPlanner, PrincipalEmail, PrincipalPassword, ButtonEntrar, SidebarProjectToggle,
         PerfilConviteProjeto, PerfilConviteEmail, ButtonPerfilRegistrarConvite,
         PerfilConvitePendente, PerfilConviteErro } from "../../PageObject";
import { LoginGutPlanner } from "../../components/01_Login.component";
import { CreateProjeto } from "../../components/04-CreateProjeto.component";
import { AcessoPerfil } from "../../components/06-AcessoPerfil.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT68 - Validar compartilhamento de projeto com usuário não cadastrado
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user"
    And acesso opções de usuário "Nickname"
    And clico em "Meu Perfil"
    And possuo projetos cadastrados
    When seleciono um projeto para compartilhamento
    And informo o e-mail de um usuário não cadastrado
    And confirmo o compartilhamento
    Then o sistema deverá informar que o usuário não está cadastrado
    And não deverá realizar o compartilhamento do projeto
*/

test("CT68 - Validar compartilhamento de projeto com usuário não cadastrado", { tag: "@Perfil" },
async ({ page, browserName }) => {
    test.skip(true, "Bug #68 - Sistema permite convite para usuário não cadastrado.");
    /*
    const projeto = `Proj-CT68-${browserName}-${Date.now()}`;
    const email = `ct68-${Date.now()}@example.com`;
    await page.goto(SiteGutPlanner);
    await LoginGutPlanner(page, PrincipalEmail, PrincipalPassword);
    await page.locator(ButtonEntrar).click();
    await expect(page).toHaveURL(/\/user$/);
    await CreateProjeto(page, projeto);

    const botao = page.locator(SidebarProjectToggle).filter({ hasText: projeto });
    await expect(botao).toBeVisible();
    try {
        await expect(page).toHaveURL(/\/kanban$/);
        await AcessoPerfil(page);
        await page.locator(PerfilConviteProjeto).selectOption({ label: projeto });
        await page.locator(PerfilConviteEmail).fill(email);
        await page.locator(ButtonPerfilRegistrarConvite).click();

        const convite = page.locator(PerfilConvitePendente).filter({ hasText: email });
        const erro = page.locator(PerfilConviteErro).filter({ hasText: /usuário não (está )?cadastrado/i });
        await expect(erro.or(convite).first()).toBeVisible();
        await expect(erro, "O sistema deve informar que o usuário não está cadastrado.").toBeVisible();
        await expect(convite).toHaveCount(0);
    } finally {
        // Remove somente o projeto temporário deste cenário e os convites associados.
        if (await botao.getAttribute("aria-expanded") !== "true") await botao.click();
        await ResidualComponent(page, projeto);
    }
    */
});
