import { test, expect } from "@playwright/test";
import { SiteGutPlanner, TarefaCreate, TaskModal, TaskTitle, TaskRow,
         ButtonTaskCancel } from "../../PageObject"
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { AcessoTarefa } from "../../components/05-AcessoTarefa.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT50 - Validar cancelamento de cadastro de tarefa.
    Given que estou logado no portal User com usuário cadastrado
    And cadastro um novo projeto
    And estou na tela de tarefas deste projeto
    And cliquei na função "+"
    When clico em "Cancelar" cadastro de tarefa
    Then o modal será fechado com a listagem de tarefas route deste projeto:{Id}
*/

test("CT50 - Validar cancelamento de cadastro de tarefa.", { tag: "@Tarefa" },
async ({ page, browserName }) => {
    const name= "Alguma coisa";
    await page.goto(SiteGutPlanner);
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user/);
    const { projeto, menuId } = await AcessoTarefa(page, browserName);

    await page.locator(TarefaCreate).click();
    await expect(page.locator(TaskModal)).toBeVisible();
    await page.locator(TaskTitle).fill(name);
    await page.locator(ButtonTaskCancel).click();
    await expect(page.locator(TaskModal)).toBeHidden();

    await expect(page).toHaveURL(new RegExp(`/user/projeto/${menuId?.replace("sidebar-project-menu-", "")}/tarefas`));
    await expect(page.locator(TaskRow)).toHaveCount(0);

    // Remove os dados gerados pela automação para evitar registros residuais no ambiente de produção.
    await ResidualComponent(page,projeto);
});
