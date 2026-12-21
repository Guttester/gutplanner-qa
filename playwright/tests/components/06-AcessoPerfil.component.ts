import { expect, type Page } from "@playwright/test";
import { ButtonMeuPerfil, PerfilMenu, PerfilToggle } from "../PageObject";

export async function AcessoPerfil(page: Page) {
    await page.locator(PerfilToggle).click();
    await expect(page.locator(PerfilMenu)).toBeVisible();
    await page.locator(ButtonMeuPerfil).click();
    await expect(page).toHaveURL(/\/user\/meu-perfil$/);
}
