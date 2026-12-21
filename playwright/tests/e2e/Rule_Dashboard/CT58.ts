import { test, expect } from "@playwright/test";
import { ButtonDashHome, DashTaskRow, TaskModal, ButtonDashTaskSearch, DashProjectSelected, DashTaskEmpty } from "../../PageObject";
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { CriarTarefas, RespeitarLimiteDeProjetos } from "../../components/03_CreateProjetoTarefa.component";
import { CreateProjeto } from "../../components/04-CreateProjeto.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT58 - Validar busca de tarefas
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
    And possuo projetos com tarefas cadastradas
    And visualizo campo busca e se estou em "Todos os projetos"
    When preencho com titulo no campo de busca uma tarefa existente
    Then irá exibir a tarefa na listagem
    And não deve parecer "Nenhuma tarefa encontrada."
*/

test("CT58 - Validar busca de tarefas", { tag: "@Dashboard" },
async ({ page, browserName }) => {
    test.setTimeout(100_000);
    const projeto = `Proj-${browserName}-${Date.now()}`;
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user$/);
    await RespeitarLimiteDeProjetos(page);
    await CreateProjeto(page, projeto);

    try {
        const titulo = `Buscar tarefa ${projeto}`;
        await CriarTarefas(page, projeto, [
            { nome: titulo, status: "pending" },
            { nome: "Outra tarefa", status: "progress" }
        ]);
        await page.locator(ButtonDashHome).click();
        await expect(page).toHaveURL(/\/user$/);

        const lista = page.locator(DashTaskRow);
        await expect(page.locator(DashProjectSelected)).toHaveText("Todos os projetos");
        await expect(lista.filter({ hasText: projeto })).toHaveCount(2);
        await page.locator(ButtonDashTaskSearch).fill(titulo);
        await expect(lista).toHaveCount(1);
        await expect(lista.getByText(titulo, { exact: true })).toBeVisible();
        await expect(page.locator(DashTaskEmpty)).toHaveCount(0);
    } finally {
        // Remove o projeto criado pelo teste e suas tarefas.
        if (await page.locator(TaskModal).isVisible()) await page.keyboard.press("Escape");
        await ResidualComponent(page, projeto);
    }
});
