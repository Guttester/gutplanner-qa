import { test, expect } from "@playwright/test";
import { DashIndicadorProjeto, SidebarProjectToggle, TaskModal } from "../../PageObject";
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { CriarTarefas, RespeitarLimiteDeProjetos } from "../../components/03_CreateProjetoTarefa.component";
import { CreateProjeto } from "../../components/04-CreateProjeto.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT54 - Validar Dashboard indicador de projetos
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user"
            | ou clico no button "Dashboard" no topo direito. |
    And possuo projetos com tarefas cadastradas
    When o Dashboard é carregado
    Then o sistema irá exibir a quantidade de projetos existentes na conta do usuário
*/

test("CT54 - Validar Dashboard indicador de projetos", { tag: "@Dashboard" },
async ({ page, browserName }) => {
    test.setTimeout(100_000);
    const projeto = `Proj-${browserName}-${Date.now()}`;
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user$/);
    await RespeitarLimiteDeProjetos(page);
    await CreateProjeto(page, projeto);

    try {
        await CriarTarefas(page, projeto);
        await page.getByRole("button", { name: "Dashboard", exact: true }).click();
        await expect(page).toHaveURL(/\/user$/);

        const quantidade = await page.locator(DashIndicadorProjeto).innerText();
        const indicador = page.locator(DashIndicadorProjeto);
        await expect(indicador.getByText(String(quantidade).padStart(2, "0"), { exact: true })).toBeVisible();
    } finally {
        // Remove o projeto criado pelo teste e suas tarefas.
        if (await page.locator(TaskModal).isVisible()) await page.keyboard.press("Escape");
        await ResidualComponent(page, projeto);
    }
});