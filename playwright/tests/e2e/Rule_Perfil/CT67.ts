import { test, expect } from "@playwright/test";
import { SiteGutPlanner, PrincipalEmail, PrincipalPassword, ButtonEntrar, SidebarProjectToggle,
         PerfilConviteProjeto, PerfilConviteEmail, ButtonPerfilRegistrarConvite,
         PerfilConvitePendente, SecondEmail, SecondPassword, KanbanBoard } from "../../PageObject";
import { LoginGutPlanner } from "../../components/01_Login.component";
import { CreateProjeto } from "../../components/04-CreateProjeto.component";
import { AcessoPerfil } from "../../components/06-AcessoPerfil.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT67 - Validar compartilhamento de projeto com usuário cadastrado
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user"
    And acesso opções de usuário "Nickname"
    And clico em "Meu Perfil"
    And possuo projetos cadastrados
    When seleciono um projeto para compartilhamento
    And informo o e-mail de um usuário cadastrado
    And confirmo o compartilhamento
    Then o sistema irá compartilhar o projeto com o usuário informado
    And o usuário deverá possuir acesso ao projeto compartilhado
*/

test("CT67 - Validar compartilhamento de projeto com usuário cadastrado", { tag: "@Perfil" },
async ({ page, browser, browserName }) => {
    test.skip(true, "Bug #67 - Convite não disponibilizado ao destinatário.");
    /*
    const projeto = `Proj-CT67-${browserName}-${Date.now()}`;
    await page.goto(SiteGutPlanner);
    await LoginGutPlanner(page, PrincipalEmail, PrincipalPassword);
    await page.locator(ButtonEntrar).click();
    await expect(page).toHaveURL(/\/user$/);
    await CreateProjeto(page, projeto);

    const botao = page.locator(SidebarProjectToggle).filter({ hasText: projeto });
    await expect(botao).toBeVisible();
    try {
        await expect(page).toHaveURL(/\/kanban$/);
        const rotaKanban = page.url();
        await AcessoPerfil(page);
        await page.locator(PerfilConviteProjeto).selectOption({ label: projeto });
        await page.locator(PerfilConviteEmail).fill(SecondEmail);
        await page.locator(ButtonPerfilRegistrarConvite).click();

        await expect(page.locator(PerfilConvitePendente).filter({ hasText: SecondEmail })).toContainText(projeto);

        // Confere o acesso em uma sessão independente da conta proprietária.
        const convidado = await browser.newPage();
        try {
            await convidado.goto(SiteGutPlanner);
            await LoginGutPlanner(convidado, SecondEmail, SecondPassword);
            await convidado.locator(ButtonEntrar).click();
            await expect(convidado).toHaveURL(/\/user$/);
            await convidado.goto(rotaKanban);
            await expect(convidado.locator(KanbanBoard), "O convidado deve acessar o Kanban compartilhado.").toBeVisible();
            await expect(convidado.getByText(`${projeto} / Kanban`, { exact: true })).toBeVisible();
        } finally {
            await convidado.close();
        }
    } finally {
        // Remove somente o projeto temporário deste cenário e os convites associados.
        if (await botao.getAttribute("aria-expanded") !== "true") await botao.click();
        await ResidualComponent(page, projeto);
    }
    */
});
