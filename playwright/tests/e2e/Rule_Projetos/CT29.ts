import { test, expect } from "@playwright/test";
import { SiteGutPlanner, SidebarCreateProject, SidebarNameProject, ButtonSidebarProjectSave,
         SidebarProcjetList, SidebarProjectToggle, SidebarDeleteProject, 
         SidebarDeleteConfirm} from "../../PageObject"
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";

/*
    Scenario: CT29 - Validar delete de projeto.
    Given que estou logado com usuário cadastrado
    And estou na rota inicial do portal "User"
    And nas opções do canto esquerdo de usuário, lista todos projetos cadastrados
    When clico em cima de um projeto alvo listado
    And visualizo a função "Deletar projeto"
    And clico em deletar
    Then irá mostrar uma mensagem de informe os acordos para confirmar a exclusão do projeto
    And clico no button "Sim, deletar projeto"
    And não será exibido no canto esquerdo o projeto alvo
*/

test("CT29 - Validar delete de projeto.", { tag: "@Projeto" },
async ({ page, browserName  }) => {
    const projeto = `Project01-${browserName}-${Date.now()}`;
    await page.goto(SiteGutPlanner);
    await LoginGutPlannerNoParamenter(page);
    await expect(page).toHaveURL(/\/user/);
    await page.locator(SidebarCreateProject).click();
    await page.locator(SidebarNameProject).fill(projeto);
    await page.locator(ButtonSidebarProjectSave).click();

    const projetoCriado = page.locator(SidebarProjectToggle).filter({ hasText: projeto });
    await expect(projetoCriado).toBeVisible();
    await projetoCriado.click();

    const menuId = await projetoCriado.getAttribute("aria-controls");
    await page.locator(`#${menuId}`).locator(SidebarDeleteProject).click();
    await page.locator(SidebarDeleteConfirm).click();
    await expect(page.locator(SidebarProcjetList)).not.toContainText(projeto);
});