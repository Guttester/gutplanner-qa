import { Page, expect } from "@playwright/test";
import {  SidebarDeleteProject, SidebarDeleteConfirm, SidebarProcjetList, SidebarProjectToggle } from "../PageObject"

export const ResidualComponent = async (page: Page, projeto: string) => {
    const menuOpcaoProjeto= page.locator(SidebarProjectToggle).filter({ hasText: projeto });
    const menuId = await menuOpcaoProjeto.getAttribute("aria-controls");
    await page.locator(`#${menuId}`).locator(SidebarDeleteProject).click();
    await page.locator(SidebarDeleteConfirm).click();
    await expect(page.locator(SidebarProcjetList)).not.toContainText(projeto);
}