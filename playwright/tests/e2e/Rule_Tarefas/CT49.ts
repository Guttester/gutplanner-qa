import { test, expect } from "@playwright/test";
import { SiteGutPlanner, TarefaCreate, TaskModal, TaskTitle, ButtonTaskSave, TaskRow,
         OpenDescription, TaskDescription } from "../../PageObject"
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { AcessoTarefa } from "../../components/05-AcessoTarefa.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT49 - Validar campo descrição com até 5000 caracteres
    Given que estou logado no portal User com usuário cadastrado
    And cadastro um novo projeto
    And estou na tela de tarefas deste projeto
    And cliquei na função "+"
    And expando "Descrição"
    When preencho o campo com descrição de até 5000 caracteres
    Then clico em salvar tarefa
    And será cadastrado essa tarefa para este projeto
    And será exibida está tarefa recém cadastrada no route deste projeto:{Id}
*/

test("CT49 - Validar campo descrição com até 5000 caracteres", { tag: "@Tarefa" },
async ({ page, browserName }) => {
    const name= "Alguma coisa";
    await page.goto(SiteGutPlanner);
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user/);
    const { projeto, menuId } = await AcessoTarefa(page, browserName);

    await page.locator(TarefaCreate).click();
    await expect(page.locator(TaskModal)).toBeVisible();
    await page.locator(TaskTitle).fill(name);
    await page.locator(OpenDescription).click();
    await page.locator(TaskDescription).fill("Testando 1234567891011121314151617181920 212324252627282930");
    await page.locator(ButtonTaskSave).click();

    // Remove os dados gerados pela automação para evitar registros residuais no ambiente de produção.
    await expect(page).toHaveURL(new RegExp(`/user/projeto/${menuId?.replace("sidebar-project-menu-", "")}/tarefas`));
    await expect(page.locator(TaskRow).filter({ hasText: name })).toBeVisible();
    await ResidualComponent(page,projeto);
});