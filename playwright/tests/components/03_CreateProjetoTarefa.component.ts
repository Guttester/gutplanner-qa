import { expect, type Page } from "@playwright/test";
import { projetoKanban, type TarefaKanban } from "../../../arqv/projetoKanban";
import { SidebarProjectToggle } from "../PageObject";

// Repete apenas a requisição recusada, uma vez, no prazo indicado pela API.
export async function RespeitarLimiteDeProjetos(page: Page) {
    await page.route("**/api/projetos/**", async route => {
        let resposta = await route.fetch();
        const segundos = Number(resposta.headers()["retry-after"]);
        if (resposta.status() === 429 && segundos > 0 && segundos <= 60) {
            console.log(`HTTP 429 em ${route.request().method()}. Aguardando ${segundos}s.`);
            await page.waitForTimeout(segundos * 1000);
            resposta = await route.fetch();
        }
        await route.fulfill({ response: resposta });
    });
}

// Requer login e um projeto já existente na barra lateral.
export async function CriarTarefas(
    page: Page,
    nomeProjeto = projetoKanban.nome,
    tarefas: readonly TarefaKanban[] = projetoKanban.tarefas,
) {
    const botao = page.locator(SidebarProjectToggle).and(
        page.getByRole("button", { name: nomeProjeto, exact: true })
    );
    await expect(botao).toBeVisible();
    if (await botao.getAttribute("aria-expanded") !== "true") {
        await botao.click();
    }
    const menuId = await botao.getAttribute("aria-controls");
    await page.locator(`#${menuId} [id^="sidebar-create-task-"]`).click();

    const editor = page.locator("#task-editor-dialog");
    for (const tarefa of tarefas) {
        await page.locator("#tasks-create").click();
        await editor.locator("#editor-title").fill(tarefa.nome);
        await editor.locator("#editor-status").selectOption(tarefa.status);
        await editor.locator("#editor-save").click();
        await expect(editor).toBeHidden({ timeout: 70_000 });
        await expect(page.locator("#tasks-list")).toContainText(tarefa.nome);
    }
    return tarefas;
}
