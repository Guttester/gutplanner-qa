import { test, expect } from "@playwright/test";
import { SiteGutPlanner, TarefaCreate, TaskModal, TaskTitle, ButtonTaskSave, TaskRow,
         TarefaDelete, TarefaDeleteConfirm } from "../../PageObject"
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { AcessoTarefa } from "../../components/05-AcessoTarefa.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT53 - Validar remoção de tarefa
    Given que estou logado no portal User com usuário cadastrado
    And cadastro um projeto
    And estou na tela de tarefas
    And visualizo a função "lixeira"
    When clico neste icon button 
    Then o sistema irá mostrar um campo de confirmação de exclusão
    And clico em "Excluir"
    And o tarefa será excluída na listagem de tarefas route deste projeto:{Id}
*/

test("CT53 - Validar remoção de tarefa", { tag: "@Tarefa" },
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

    await page.locator(TaskRow).filter({ hasText: name }).locator(TarefaDelete).click();
    await expect(page.locator(TarefaDeleteConfirm)).toBeVisible();
    await page.locator(TarefaDeleteConfirm).click();

    await expect(page).toHaveURL(new RegExp(`/user/projeto/${menuId?.replace("sidebar-project-menu-", "")}/tarefas`));
    await expect(page.locator(TaskRow)).toHaveCount(0);

    // Remove os dados gerados pela automação para evitar registros residuais no ambiente de produção.
    await ResidualComponent(page,projeto);
});
