import { test, expect } from "@playwright/test";
import { ButtonDashHome, DashTaskRow, TaskModal, ButtonDashTaskSearch, DashProjectFilter, DashTaskEmpty, SidebarProjectToggle } from "../../PageObject";
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { CriarTarefas, RespeitarLimiteDeProjetos } from "../../components/03_CreateProjetoTarefa.component";
import { CreateProjeto } from "../../components/04-CreateProjeto.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT59 - Validar busca de tarefas por projeto
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
    And possuo projetos com tarefas cadastradas
    And seleciono um projeto existente
    And visualizo campo busca
    When preencho com titulo no campo de busca uma tarefa existente
    Then será exibida a tarefa correspondente na listagem
    And não devem ser exibidas tarefas pertencentes a outros projetos
    And não deve ser exibida a mensagem "Nenhuma tarefa encontrada."
*/

test("CT59 - Validar busca de tarefas por projeto", { tag: "@Dashboard" },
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

        const outroProjeto = `Outro-${browserName}-${Date.now()}`;
        await CreateProjeto(page, outroProjeto);
        try {
            await CriarTarefas(page, outroProjeto, [{ nome: titulo, status: "pending" }]);
            await page.locator(ButtonDashHome).click();
            await expect(page).toHaveURL(/\/user$/);

            const lista = page.locator(DashTaskRow);
            await expect(lista.getByText(titulo, { exact: true })).toHaveCount(2);
            await page.locator(DashProjectFilter).selectOption({ label: projeto });
            await page.locator(ButtonDashTaskSearch).fill(titulo);
            await expect(lista).toHaveCount(1);
            await expect(lista.getByText(titulo, { exact: true })).toBeVisible();
            await expect(lista).toContainText(projeto);
            await expect(lista.filter({ hasText: outroProjeto })).toHaveCount(0);
            await expect(page.locator(DashTaskEmpty)).toHaveCount(0);
        } finally {
            if (await page.locator(TaskModal).isVisible()) await page.keyboard.press("Escape");
            await ResidualComponent(page, outroProjeto);
        }
    } finally {
        // Remove o projeto criado pelo teste e suas tarefas.
        if (await page.locator(TaskModal).isVisible()) await page.keyboard.press("Escape");
        const botao = page.locator(SidebarProjectToggle).filter({ hasText: projeto });
        if (await botao.getAttribute("aria-expanded") !== "true") await botao.click();
        await ResidualComponent(page, projeto);
    }
});
