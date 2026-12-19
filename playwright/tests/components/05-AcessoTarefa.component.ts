import { Page, expect } from "@playwright/test";
import { SidebarProjectToggle, SidebarCreateTask } from "../PageObject";
import { CreateProjeto } from "./04-CreateProjeto.component";

export const AcessoTarefa = async (page: Page, browserName: string) => {
    const projeto = `Proj-${browserName}-${Date.now()}`;
    await expect(page).toHaveURL(/\/user/);
    await CreateProjeto(page,projeto);

    const menuOpcaoProjeto= page.locator(SidebarProjectToggle).filter({ hasText: projeto });
    await expect(menuOpcaoProjeto).toBeVisible();
    await menuOpcaoProjeto.click();

    const menuId = await menuOpcaoProjeto.getAttribute("aria-controls");
    await page.locator(`#${menuId}`).locator(SidebarCreateTask).click();
    await expect(page).toHaveURL(new RegExp(`/user/projeto/${menuId?.replace("sidebar-project-menu-", "")}/tarefas`));
    
    return { projeto, menuId };
};