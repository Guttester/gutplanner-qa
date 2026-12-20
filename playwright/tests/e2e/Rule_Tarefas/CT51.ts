import { test, expect } from "@playwright/test";
import { SiteGutPlanner, TarefaCreate, TaskModal, TaskTitle, ButtonTaskSave, TaskRow,
         TarefaSearch } from "../../PageObject"
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { AcessoTarefa } from "../../components/05-AcessoTarefa.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT51 - Validar busca por tarefa
    Given que estou logado no portal User com usuário cadastrado
    And cadastro um novo projeto
    And estou na tela de tarefas deste projeto
    When digito um titulo de tarefa pré existente.
    Then a tarefa será filtrada com o titulo correspondente
*/

test("CT51 - Validar busca por tarefa", { tag: "@Tarefa" },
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

    await page.locator(TarefaCreate).click();
    await page.locator(TaskTitle).fill("Outra tarefa");
    await page.locator(ButtonTaskSave).click();
    await expect(page.locator(TaskModal)).toBeHidden();
    await expect(page.locator(TaskRow)).toHaveCount(2);

    await page.locator(TarefaSearch).fill(name);
    await expect(page).toHaveURL(new RegExp(`/user/projeto/${menuId?.replace("sidebar-project-menu-", "")}/tarefas`));
    await expect(page.locator(TaskRow)).toHaveCount(1);
    await expect(page.locator(TaskRow).filter({ hasText: name })).toBeVisible();

    // Remove os dados gerados pela automação para evitar registros residuais no ambiente de produção.
    await ResidualComponent(page,projeto);
});
