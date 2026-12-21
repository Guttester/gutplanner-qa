import { test, expect } from "@playwright/test";
import { ButtonDashHome, DashTaskRow, TaskModal, ButtonDashTaskManage, TaskRow, TarefaEdit } from "../../PageObject";
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { CriarTarefas, RespeitarLimiteDeProjetos } from "../../components/03_CreateProjetoTarefa.component";
import { CreateProjeto } from "../../components/04-CreateProjeto.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT62 - Validar acesso à edição pela tarefa
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
    And possuo projetos com tarefas cadastradas
    When clico no icon button do "lápis"
    Then serei direcionado para route pertencente ao projeto pra edição da tarefa alvo
*/

test("CT62 - Validar acesso à edição pela tarefa", { tag: "@Dashboard" },
async ({ page, browserName }) => {
    test.setTimeout(100_000);
    const projeto = `Proj-${browserName}-${Date.now()}`;
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user$/);
    await RespeitarLimiteDeProjetos(page);
    await CreateProjeto(page, projeto);

    try {
        const titulo = "Conferir edição da tarefa";
        await CriarTarefas(page, projeto, [{ nome: titulo, status: "pending" }]);
        await expect(page).toHaveURL(/\/tarefas$/);
        const rotaTarefas = page.url();
        await page.locator(ButtonDashHome).click();
        await expect(page).toHaveURL(/\/user$/);

        const tarefa = page.locator(DashTaskRow).filter({ hasText: projeto });
        await expect(tarefa.getByText(titulo, { exact: true })).toBeVisible();
        await tarefa.locator(ButtonDashTaskManage).click();
        await expect(page).toHaveURL(rotaTarefas);
        await expect(page.locator(TaskRow).filter({ hasText: titulo }).locator(TarefaEdit)).toBeVisible();
    } finally {
        // Remove o projeto criado pelo teste e suas tarefas.
        if (await page.locator(TaskModal).isVisible()) await page.keyboard.press("Escape");
        await ResidualComponent(page, projeto);
    }
});
