import { test, expect } from "@playwright/test";
import { SidebarCreateProject, SidebarNameProject, ButtonSidebarProjectSave,
         SidebarProjectToggle, SidebarDeleteProject, Sidebarkanban,
         SidebarDeleteConfirm, KanbanBoard, KanbanTaskList, KanbanBacklog,
         KanbanProgress, KanbanReview, KanbanDone } from "../../PageObject";
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { CriarTarefas, RespeitarLimiteDeProjetos } from "../../components/03_CreateProjetoTarefa.component";

/*
    Scenario: CT30 - Validar Listagem de tarefas em quadro kanban
    Given que estou logado com usuário cadastrado
    And estou na rota inicial do portal "User"
    And nas opções do canto esquerdo de usuário, lista todos projetos cadastrados
    When clico em cima de um projeto alvo listado
    And visualizo a função Kanban
    And clico neste textLink
    Then será direcionado para o route Kanban deste projeto
    And visualizo todas as tarefas nas colunas correspondentes aos seus status
*/

test("CT30 - Validar Listagem de tarefas em quadro kanban", { tag: "@Projeto" },
async ({ page, browserName }) => {
    test.setTimeout(100_000);
    const projeto = `Project01-${browserName}-${Date.now()}`;
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user/);
    await page.locator(SidebarCreateProject).click();
    await page.locator(SidebarNameProject).fill(projeto);
    await page.locator(ButtonSidebarProjectSave).click();

    const projetoCriado = page.locator(SidebarProjectToggle).filter({ hasText: projeto });
    await expect(projetoCriado).toBeVisible();
    const menuId = await projetoCriado.getAttribute("aria-controls");
    const menu = page.locator(`#${menuId}`);
    await RespeitarLimiteDeProjetos(page);

    try {
        const tarefas = await CriarTarefas(page, projeto);
        await menu.locator(Sidebarkanban).click();
        await expect(page).toHaveURL(/\/kanban$/);
        await expect(page.getByText(`${projeto} / Kanban`)).toBeVisible();
        const quadro = page.locator(KanbanBoard);
        await expect(quadro.locator(KanbanTaskList)).toHaveCount(tarefas.length);

        const colunas = {
            pending: KanbanBacklog,
            progress: KanbanProgress,
            review: KanbanReview,
            done: KanbanDone,
        };

        for (const tarefa of tarefas) {
            const coluna = quadro.locator(colunas[tarefa.status]);
            await expect(coluna.getByText(tarefa.nome, { exact: true })).toBeVisible();
        }
    } finally {
        await page.keyboard.press("Escape");
        await menu.locator(SidebarDeleteProject).click();
        await page.locator(SidebarDeleteConfirm).click();
        await expect.soft(projetoCriado).toHaveCount(0, { timeout: 70_000 });
    }
});
