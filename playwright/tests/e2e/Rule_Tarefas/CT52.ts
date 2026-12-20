import { test, expect } from "@playwright/test";
import { SiteGutPlanner, TarefaCreate, TaskModal, TaskTitle, ButtonTaskSave, TaskRow,
         TarefaEdit, TaskPriority, TaskCategory } from "../../PageObject"
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { AcessoTarefa } from "../../components/05-AcessoTarefa.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT52 - Validar update de tarefa
    Given que estou logado no portal User com usuário cadastrado
    And cadastro um projeto
    And estou na tela de tarefas
    And visualizo a função "Lápis"
    When clico neste icon button 
    And atribuo ao devidos campos com valores atualizados
    And clico em salvar tarefa
    Then será atualizado essa tarefa para este projeto
    And será exibida está tarefa recém atualizada no route deste projeto:{Id}
*/

test("CT52 - Validar update de tarefa", { tag: "@Tarefa" },
async ({ page, browserName }) => {
    const name= "Alguma coisa";
    await page.goto(SiteGutPlanner);
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user/);
    const { projeto, menuId } = await AcessoTarefa(page, browserName);

    await page.locator(TarefaCreate).click();
    await expect(page.locator(TaskModal)).toBeVisible();
    await page.locator(TaskTitle).fill(name);
    await page.locator(ButtonTaskSave).click();
    await expect(page.locator(TaskModal)).toBeHidden();
    await expect(page.locator(TaskRow).filter({ hasText: name })).toBeVisible();

    await page.locator(TaskRow).filter({ hasText: name }).locator(TarefaEdit).click();
    await expect(page.locator(TaskModal)).toBeVisible();
    await expect(page.locator(TaskTitle)).toHaveValue(name);
    await page.locator(TaskTitle).fill("Tarefa atualizada");
    await page.locator(TaskCategory).selectOption({ label: "QA & Testes" });
    await page.locator(TaskPriority).selectOption({ label: "Alta" });
    await page.locator(ButtonTaskSave).click();
    await expect(page.locator(TaskModal)).toBeHidden();

    await expect(page).toHaveURL(new RegExp(`/user/projeto/${menuId?.replace("sidebar-project-menu-", "")}/tarefas`));
    await expect(page.locator(TaskRow)).toHaveCount(1);
    await expect(page.locator(TaskRow).filter({ hasText: "Tarefa atualizada" })).toBeVisible();
    await expect(page.locator(TaskRow)).toContainText("QA & Testes");
    await expect(page.locator(TaskRow)).toContainText("Alta");

    // Remove os dados gerados pela automação para evitar registros residuais no ambiente de produção.
    await ResidualComponent(page,projeto);
});
