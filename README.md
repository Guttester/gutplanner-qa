<h2 align="left">
  GutPlanner-QA
  <img align="right" src="https://img.shields.io/badge/STATUS-EM%20DESENVOLVIMENTO-FF6A00?style=for-the-badge&labelColor=111111" alt="Status">
  &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;
  <sub>v0.0.1</sub>
</h2>
<br><br>
O **GutPlanner-QA** é um projeto de portfólio voltado à garantia da qualidade de software (QA) da aplicação **GutPlanner**, uma plataforma de gerenciamento de projetos e tarefas. O repositório reúne diferentes abordagens de automação de testes, organizadas em `playwright/`, `cypress/`, `selenium/` e `pytest/`.

O foco técnico inclui testes funcionais, testes de ponta a ponta (E2E), validação de regras de negócio, testes de regressão e integração contínua (CI), com ênfase na **confiabilidade, rastreabilidade e manutenibilidade dos testes automatizados**.

**ID Project:** https://guttester.io/projeto/6aebdc842aa461f7130733a3

### Tecnologias Utilizada

<p align="left">
  <img src="https://img.shields.io/badge/Cypress-555555?style=flat&logo=cypress&logoColor=white">
  <img src="https://img.shields.io/badge/Selenium-555555?style=flat&logo=selenium&logoColor=white">
  <img src="https://img.shields.io/badge/Pytest-555555?style=flat&logo=pytest&logoColor=white">
  <img src="https://img.shields.io/badge/Playwright-555555?style=flat&logo=playwright&logoColor=white">
  <img src="https://img.shields.io/badge/TypeScript-555555?style=flat&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/Java-555555?style=flat&logo=openjdk&logoColor=white">
  <img src="https://img.shields.io/badge/Python-555555?style=flat&logo=python&logoColor=white">
  <img src="https://img.shields.io/badge/GitHub_Actions-555555?style=flat&logo=githubactions&logoColor=white">
</p>

<h2>Resultados por módulo</h2>
<table>
  <thead>
    <tr>
      <th align="left">Módulo (Rule)</th>
      <th align="center">PENDING</th>
      <th align="center">PASSED</th>
      <th align="center">FAILED</th>
      <th align="center">BLOCKED</th>
      <th align="center">SKIPPED</th>
      <th align="center">N/A</th>
      <th align="center">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th align="left">Autenticação</th>
      <td align="center">0</td>
      <td align="center">13</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">13</td>
    </tr>
    <tr>
      <th align="left">Cadastro de usuário</th>
      <td align="center">0</td>
      <td align="center">13</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">1</td>
      <td align="center">0</td>
      <td align="center">14</td>
    </tr>
    <tr>
      <th align="left">Gerenciamento de projetos</th>
      <td align="center">0</td>
      <td align="center">3</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">3</td>
    </tr>
    <tr>
      <th align="left">Gerenciamento de tarefas</th>
      <td align="center">0</td>
      <td align="center">19</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">4</td>
      <td align="center">0</td>
      <td align="center">23</td>
    </tr>
    <tr>
      <th align="left">Dashboard</th>
      <td align="center">0</td>
      <td align="center">9</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">9</td>
    </tr>
    <tr>
      <th align="left">Meu Perfil</th>
      <td align="center">0</td>
      <td align="center">4</td>
      <td align="center">2</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">6</td>
    </tr>
    <tr>
      <th align="left">Gerenciamento Kanban</th>
      <td align="center">9</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">0</td>
      <td align="center">9</td>
    </tr>
    <tr>
      <th align="left">Total</th>
      <td align="center">9</td>
      <td align="center">61</td>
      <td align="center">2</td>
      <td align="center">0</td>
      <td align="center">5</td>
      <td align="center">0</td>
      <td align="center">77</td>
    </tr>
  </tbody>
</table>

- **Playwright:** Regressivos, dominio, funcional. Finalizando
- **Cypress:** Regressivos, dominio, funcional. Aguardando desenvolvimento
- **Selenium:** Regressivos, dominio, funcional. Aguardando desenvolvimento
- **PyTest:** Testes de Contrato, Api, etc. Ainda está fase de planejamento.

## Falhas
Cenários classificados como SKIPPED na automação e suas respectivas justificativas.

<p>
<strong>CT27 — Validar criação de conta</strong><br>
Justificativa: evitar a criação massiva de contas em produção.<br><br>
<strong>CT45 — Validar inclusão de arquivo em anexo de até 5 MB</strong><br>
<strong>CT46 — Validar visualização de anexo</strong><br>
<strong>CT47 — Validar download de anexo</strong><br>
<strong>CT48 — Validar remoção de anexo</strong><br>
Justificativa (CT45–CT48): falhas identificadas previamente durante os testes exploratórios, seguindo a abordagem Shift Left.<br><br>
<strong>CT67 — Validar compartilhamento de projeto com usuário cadastrado</strong><br>
Justificativa: o convite permanece pendente, sem possibilidade de aceite pelo destinatário.<br>
<strong>CT68 — Validar compartilhamento de projeto com usuário não cadastrado</strong><br>
Justificativa: o sistema permite registrar convites para endereços de e-mail sem cadastro.
</p>

## Relatório

**1. Layout Shift — Exibição de senhas**  
A validação de senhas divergentes desloca o botão "Mostrar senhas", podendo comprometer o clique. Recomenda-se reservar espaço para as mensagens de validação.

**2. Duplicidade de projetos**  
O sistema permite projetos com nomes idênticos e IDs distintos. Recomenda-se avaliar a unicidade de nomes por usuário.

**3. Considerações sobre a execução**  
Falhas identificadas durante a abordagem Shift Left motivaram a suspensão de alguns cenários (SKIPPED). Os CT67 e CT68 permanecem como FAILED no relatório funcional para preservar o histórico dos defeitos.

## Instalação e execução do Playwright

### Instalação

```bash
cd playwright
npm ci
npx playwright install
```

### Comandos de execução

```bash
# Executar cenário individual com evidências
npx playwright test CT01.ts --project=chromium --trace on --headed

# Executar cenário individual nos três navegadores
npx playwright test --grep "CT01"

# Executar cenários por módulo
npx playwright test --grep "@Projeto" --workers=1

# Executar toda a suíte
npx playwright test --workers=1

# Visualizar relatório HTML
npx playwright show-report
```
