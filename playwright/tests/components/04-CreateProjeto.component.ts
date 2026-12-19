import { Page, expect } from "@playwright/test";
import { SidebarCreateProject, SidebarNameProject, ButtonSidebarProjectSave } from "../PageObject";

export const CreateProjeto = async (page: Page, nameProjeto: string) => {
    await expect(page).toHaveURL(/\/user/);
    await page.locator(SidebarCreateProject).click();
    await page.locator(SidebarNameProject).fill(nameProjeto);
    await page.locator(ButtonSidebarProjectSave).click();
};
