import { test, expect } from "@playwright/test";
import { SiteGutPlanner, ButtonMeuPerfil, PerfilToggle, ButtonEntrar, PerfilMenu,
         NamePerfilEditor, ButtonPerfilSave, Notificacoes, ButtonLogout,
        } from "../../PageObject";
import { PrincipalEmail, PrincipalPassword } from "../../PageObject";
import { LoginGutPlanner } from "../../components/01_Login.component";

/*
    Scenario: CT63 - Validar alteração de nome de demonstração
    Given que estou logado no portal User com usuário cadastrado
    And estou na rota inicial "/user"
    And Acesso opções de usuário "Nickname"
    And clico em "Meu Perfil"
    When preencho nome com outro valor
    And clico em "Salvar nome na demonstração"
    Then o nome de usuário será atualizado
*/

test("CT63 - Validar alteração de nome de demonstração", { tag: "@Perfil" },
async ({ page, browserName }) => {
    await page.goto(SiteGutPlanner);
    await LoginGutPlanner(page, PrincipalEmail, PrincipalPassword);
    await page.locator(ButtonEntrar).click();
    await expect(page).toHaveURL(/\/user/);

    await page.locator(PerfilToggle).click();
    await expect(page.locator(PerfilMenu)).toBeVisible();
    await page.locator(ButtonMeuPerfil).click();
    await expect(page).toHaveURL(/\/user\/meu-perfil/);
    await page.locator(NamePerfilEditor).fill("Tester");
    await page.locator(ButtonPerfilSave).click();
    await expect(page.locator(Notificacoes)).toHaveText("Sucesso");
    await page.locator(ButtonLogout).click();
});