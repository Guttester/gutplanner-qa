# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Rule_Cadastro_User\CT24.ts >> CT24 - Validar mostrar senha
- Location: tests\e2e\Rule_Cadastro_User\CT24.ts:13:1

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator:  locator('#cadastro-password')
Expected: "text"
Received: "password"
Timeout:  5000ms

Call log:
  - Expect "toHaveAttribute" locator('#cadastro-password') with timeout 5000ms
  - waiting for locator('#cadastro-password')
    14 × locator resolved to <input name="password" type="password" aria-invalid="false" id="cadastro-password" formcontrolname="password" autocomplete="new-password" aria-describedby="cadastro-password-error" class="h-12 w-full rounded-xl border border-gray-200 bg-transparent px-4 text-sm text-gray-900 outline-cyan-500 dark:border-gray-700 dark:bg-gray-800/40 dark:text-gray-100 ng-dirty ng-valid ng-touched"/>
       - unexpected value "password"

```

```yaml
- textbox "Senha": A12345678
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { SiteGutPlanner, CriarConta, CadastroSenha, CadastroConfirmarSenha, CadastroConfirmarSenhaError,
  3  |          MostrarOcultarSenha } from "../../PageObject"
  4  | 
  5  | /*
  6  |     Scenario: CT24 - Validar mostrar senha
  7  |     Given estou na tela de cadastro de usuário
  8  |     And visualizo função "mostrar senhas"
  9  |     When clico no textLink mostrar senhas
  10 |     Then os campos "senha" e "confirmar senha", em que estão inseridos valores será exibidos
  11 | */
  12 | 
  13 | test("CT24 - Validar mostrar senha", { tag: "@Cadastro" },
  14 | async ({ page, browserName  }) => {
  15 |     let senha = "A12345678"; let senhaConfirma = "A1234";
  16 |     await page.goto(SiteGutPlanner);
  17 |     await page.locator(CriarConta).click();
  18 |     await page.locator(CadastroSenha).fill(senha);
  19 |     await page.locator(CadastroConfirmarSenha).fill(senhaConfirma);
  20 |     await expect(page.locator(CadastroSenha)).toHaveAttribute("type", "password");
  21 |     await expect(page.locator(CadastroConfirmarSenha)).toHaveAttribute("type", "password");
  22 |     
  23 |     await page.locator(MostrarOcultarSenha).click();
  24 | 
  25 |     console.log({
  26 |         navegador: browserName,
  27 |         senha: await page.locator(CadastroSenha).getAttribute("type"),
  28 |         confirmarSenha: await page.locator(CadastroConfirmarSenha).getAttribute("type")
  29 |     });
  30 | 
> 31 |     await expect(page.locator(CadastroSenha)).toHaveAttribute("type", "text");
     |                                               ^ Error: expect(locator).toHaveAttribute(expected) failed
  32 |     await expect(page.locator(CadastroConfirmarSenha)).toHaveAttribute("type", "text");
  33 | });
```