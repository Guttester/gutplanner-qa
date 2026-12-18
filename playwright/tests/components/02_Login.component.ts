import { Page } from '@playwright/test';
import { Username, Password, SiteGutPlanner, ButtonEntrar } from '../PageObject';

export const LoginGutPlannerNoParamenter = async (page: Page) => {
    //User Valido
    let email= "tester@hotmail.com"; let password= "gutester123";
    await page.goto(SiteGutPlanner);
    await page.locator(Username).fill(email);
    await page.locator(Password).fill(password);
    await page.locator(ButtonEntrar).click();
};