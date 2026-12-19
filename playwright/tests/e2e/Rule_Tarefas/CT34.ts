import { test, expect } from "@playwright/test";
import { SiteGutPlanner, TarefaCreate, TaskModal, TaskTitle, ButtonTaskSave, TaskRow,
         TaskAssignee } from "../../PageObject"
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { AcessoTarefa } from "../../components/05-AcessoTarefa.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT34 - Validar selector na listagem de usuário responsável
    Given que estou logado no portal User com usuário cadastrado
    And cadastro um novo projeto
    And estou na tela de tarefas deste projeto
    And cliquei na função "+"
    And expando "Dados de tarefa"
    When seleciono um usuário responsável neste combobox
    And preencho campo titulo
    And clico em salvar tarefa
    Then será cadastrado essa tarefa para este projeto
    And será exibida está tarefa recém cadastrada no route deste projeto:{Id}
*/

test("CT34 - Validar selector na listagem de usuário responsável", { tag: "@Tarefa" },
async ({ page, browserName }) => {
    const name= "Alguma coisa";
    await page.goto(SiteGutPlanner);
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user/);
    const { projeto, menuId } = await AcessoTarefa(page, browserName);

    await page.locator(TarefaCreate).click();
    await expect(page.locator(TaskModal)).toBeVisible();
    await page.locator(TaskTitle).fill(name);
    await page.locator(TaskAssignee).selectOption({ label: "Tester" });
    await page.locator(ButtonTaskSave).click();

    // Remove os dados gerados pela automação para evitar registros residuais no ambiente de produção.
    await expect(page).toHaveURL(new RegExp(`/user/projeto/${menuId?.replace("sidebar-project-menu-", "")}/tarefas`));
    await expect(page.locator(TaskRow).filter({ hasText: name })).toBeVisible();
    await ResidualComponent(page,projeto);
});