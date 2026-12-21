import { test, expect } from "@playwright/test";
import { ButtonDashHome, ButtonDashRecentProject, SidebarProjectToggle, KanbanBoard } from "../../PageObject";
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { RespeitarLimiteDeProjetos } from "../../components/03_CreateProjetoTarefa.component";
import { CreateProjeto } from "../../components/04-CreateProjeto.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT60 - Validar navegação por projetos recentes
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
    And possuo projetos cadastrados
    When clico no icon button seta de navegação
    Then serei direcionado para route pertencente ao projeto da tela kanban
*/

test("CT60 - Validar navegação por projetos recentes", { tag: "@Dashboard" },
async ({ page, browserName }) => {
    test.setTimeout(100_000);
    const projeto = `Proj-${browserName}-${Date.now()}`;
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user$/);
    await RespeitarLimiteDeProjetos(page);
    await CreateProjeto(page, projeto);

    try {
        await expect(page).toHaveURL(/\/kanban$/);
        const rotaKanban = page.url();
        await page.locator(ButtonDashHome).click();
        await expect(page).toHaveURL(/\/user$/);

        await page.locator(ButtonDashRecentProject).filter({ hasText: projeto }).click();
        await expect(page).toHaveURL(rotaKanban);
        await expect(page.locator(KanbanBoard)).toBeVisible();
        await expect(page.getByText(`${projeto} / Kanban`, { exact: true })).toBeVisible();
    } finally {
        // Remove o projeto criado pelo teste e suas tarefas.
        const botao = page.locator(SidebarProjectToggle).filter({ hasText: projeto });
        if (await botao.getAttribute("aria-expanded") !== "true") await botao.click();
        await ResidualComponent(page, projeto);
    }
});
