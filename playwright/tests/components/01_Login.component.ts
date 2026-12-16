import { Page } from '@playwright/test';
import { Username, Password } from '../PageObject';

export const LoginGutPlanner = async (page: Page, email: string, password: string) => {
    await page.locator(Username).fill(email);
    await page.locator(Password).fill(password);
};