import { test, expect } from "@playwright/test";
import { TarefaCreate, TaskModal, TaskTitle, TaskCategory, TaskAssignee, TaskDueDate,
         TaskStatus, TaskPriority, OpenInformation, TaskInformation, OpenChecklist,
         TaskChecklistTitle, ButtonTaskChecklistAdd, TaskChecklistItem, TaskChecklistCheckbox,
         OpenLabels, TaskLabels, ButtonTaskLabelAdd, TaskDescription, ButtonTaskSave, TaskRow
       } from "../../PageObject";
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { AcessoTarefa } from "../../components/05-AcessoTarefa.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT31 - Validar cadastro de tarefa
    Given que estou logado no portal User com usuário cadastrado
    And cadastro um projeto
    And estou na tela de tarefas
    When clico no button "+"
    And preencho os campos da tarefa, exceto anexos
    And clico em salvar tarefa
    Then será cadastrado essa tarefa para este projeto
    And será exibida está tarefa recém cadastrada no route deste projeto:{Id}
*/

test("CT31 - Validar cadastro de tarefa", { tag: "@Tarefa" },
async ({ page, browserName }) => {
    const name = "Validar cadastro de tarefa";
    const prazo = new Date();
    prazo.setDate(prazo.getDate() + 7);
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user/);
    const { projeto, menuId } = await AcessoTarefa(page, browserName);

    try {
        await page.locator(TarefaCreate).click();
        await expect(page.locator(TaskModal)).toBeVisible();
        await page.locator(TaskTitle).fill(name);
        await page.locator(TaskCategory).selectOption({ label: "QA & Testes" });
        await page.locator(TaskAssignee).selectOption({ label: "Tester" });
        await page.locator(TaskDueDate).fill(prazo.toISOString().slice(0, 10));
        await page.locator(TaskStatus).selectOption({ label: "Revisão" });
        await page.locator(TaskPriority).selectOption({ label: "Alta" });

        await page.locator(OpenInformation).click();
        await page.locator(TaskInformation).fill("Cenário CT31 de cadastro de tarefa.");

        await page.locator(OpenChecklist).click();
        await page.locator(TaskChecklistTitle).fill("Conferir os dados da tarefa");
        await page.locator(ButtonTaskChecklistAdd).click();
        await expect(page.locator(TaskChecklistItem)).toHaveValue("Conferir os dados da tarefa");
        await page.locator(TaskChecklistCheckbox).check();

        await page.locator(OpenLabels).click();
        await page.locator(TaskLabels).fill("Automação");
        await page.locator(ButtonTaskLabelAdd).click();
        await expect(page.getByRole("button", { name: "Remover etiqueta Automação" })).toBeVisible();

        // Anexos fora da automação devido a um bug já identificado durante os testes de Shift Left.
        await page.locator('summary:has-text("Descrição")').click();
        await page.locator(TaskDescription).fill("Verificar se a tarefa aparece na lista do projeto após salvar.");
        await page.locator(ButtonTaskSave).click();

        await expect(page.locator(TaskModal)).toBeHidden();
        await expect(page).toHaveURL(new RegExp(`/user/projeto/${menuId?.replace("sidebar-project-menu-", "")}/tarefas`));
        await expect(page.locator(TaskRow).filter({ hasText: name })).toBeVisible();
    } finally {
        // Remove os dados gerados pela automação para evitar registros residuais no ambiente de produção.
        if (await page.locator(TaskModal).isVisible()) await page.keyboard.press("Escape");
        await ResidualComponent(page, projeto);
    }
});
