import { test, expect } from "@playwright/test";
import { SiteGutPlanner, TarefaCreate, TaskModal, TaskTitle, ButtonTaskSave, TaskRow,
         OpenLabels, TaskLabels, ButtonTaskLabelAdd } from "../../PageObject";
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";
import { AcessoTarefa } from "../../components/05-AcessoTarefa.component";
import { ResidualComponent } from "../../components/residual.component";

/*
    Scenario: CT43 - Validar inclusão de etiqueta que já esteja inserida
    Given que estou logado no portal User com usuário cadastrado
    And cadastro um novo projeto
    And estou na tela de tarefas deste projeto
    And cliquei na função "+"
    And expando "Etiquetas"
    When preencho o campo com uma etiqueta já existente
    And clico em Adicionar
    Then não deverá permitir essa inclusão
    And preencho campo titulo
    And clico em salvar tarefa
    And será cadastrado essa tarefa para este projeto
    And será exibida está tarefa recém cadastrada no route deste projeto:{Id}
*/

test("CT43 - Validar inclusão de etiqueta que já esteja inserida", { tag: "@Tarefa" },
async ({ page, browserName }) => {
    const name= "Alguma coisa";
    await page.goto(SiteGutPlanner);
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user/);
    const { projeto, menuId } = await AcessoTarefa(page, browserName);

    await page.locator(TarefaCreate).click();
    await expect(page.locator(TaskModal)).toBeVisible();
    await page.locator(TaskTitle).fill(name);
    await page.locator(OpenLabels).click();
    await page.locator(TaskLabels).fill("Ola mundo");
    await page.locator(ButtonTaskLabelAdd).click();
    await page.locator(TaskLabels).fill("Ola mundo");
    await page.locator(ButtonTaskLabelAdd).click();
    await expect(page.locator(TaskModal).getByText("Ola mundo")).toHaveCount(1);
    await page.locator(ButtonTaskSave).click();

    // Remove os dados gerados pela automação para evitar registros residuais no ambiente de produção.
    await expect(page).toHaveURL(new RegExp(`/user/projeto/${menuId?.replace("sidebar-project-menu-", "")}/tarefas`));
    await expect(page.locator(TaskRow).filter({ hasText: name })).toBeVisible();
    await ResidualComponent(page,projeto);
});
