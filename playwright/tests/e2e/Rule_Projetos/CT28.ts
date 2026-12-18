import { test, expect } from "@playwright/test";
import { SiteGutPlanner, SidebarCreateProject, SidebarNameProject, ButtonSidebarProjectSave,
         SidebarProcjetList, SidebarProjectToggle, SidebarDeleteProject, 
         SidebarDeleteConfirm} from "../../PageObject"
import { LoginGutPlannerNoParamenter } from "../../components/02_Login.component";

/*
    Scenario: CT28 - Validar cadastro de projeto
    Given que estou logado com usuário cadastrado
    And estou na rota inicial do portal "User"
    And visualizo função "+ Adicionar Projeto"
    When clico neste text link
    And preencho o campo do titulo do nome do projeto 
    And clico no button adicionar
    Then será cadastrado o projeto
    And não deve mostrar mensagem "Informe um nome com até 80 caracteres."
*/

test("CT28 - Validar cadastro de projeto", { tag: "@Projeto" },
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