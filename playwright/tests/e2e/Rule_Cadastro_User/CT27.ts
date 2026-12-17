import { test, expect } from "@playwright/test";
import { SiteGutPlanner } from "../../PageObject"

/*
    Scenario: CT27 - Validar criação de conta
    Given estou na tela de cadastro de usuário
    And preencho todos o campos de cadastro de usuário
    And Visualizo button "Criar conta"
    When clico neste button
    Then será cadastrado meu usuário no sistema gutplanner
*/

test("CT27 - Validar criação de conta", { tag: "@Cadastro" },
async ({ page }) => {
    test.skip(true, "Evitar criação massiva de contas no ambiente de produção.");
    await page.goto(SiteGutPlanner);
});