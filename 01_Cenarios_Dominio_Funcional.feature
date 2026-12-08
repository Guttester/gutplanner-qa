# ---------------- Módulo: Autenticação ----------------
Feature: Realização de login e fluxos de funcionalidades principais.

# Dominio
Scenario: CT01 - Validar campo de email com um registro cadastrado
Given
When
Then

Scenario: CT02 - Validar campo de senha com um registro cadastrado
Given
When
Then

Scenario: CT03 - Validar campo de email com um registro invalido
Given
When
Then

Scenario: CT04 - Validar campo com senha vazia.
Given
When
Then

# Funcional
Scenario: CT05 - Validar login com usuário já cadastrado
Given estou na tela principal de login de usuário
And digito minhas credenciais de email e senha
When quando clico na button "entrar"
Then será direcionado para tela principal de usuário

Scenario: CT06 - Validar login com usuário não cadastrado
Given estou na tela principal de login de usuário
And digito minhas credenciais de email e senha
When quando clico na button "entrar"
Then não irá permitir entrar no sistema

Scenario: CT07 - Validar login com usuário com campo vazio
Given estou na tela principal de login de usuário
And digito minhas credenciais de email e senha
When quando clico na button "entrar"
Then será direcionado para tela principal de usuário

Scenario: CT08 - Validar navegação para tela principal publica "GutPlanner"
Given estou na tela de "Contato" | "Docs"
When quando clico na logo textlink button "GutPlanner"
Then será direcionado para tela principal de usuário

Scenario: CT09 - Validar navegação para site portifolio externo
Given estou na tela principal de login de usuário
When quando clico no textlink button "GuTester"
Then será direcinado para site hub www.guttester.io

Scenario: CT10 - Validar navegação para site de perfil github
Given estou na tela principal de login de usuário
When quando clico no button com icone do github
Then será direcinado para site do github com o perfil "GutTester"

Scenario: CT11 - Validar navegação para site de perfil Linkedin
Given estou na tela principal de login de usuário
When quando clico no button com icone do Linkedin
Then será direcinado para site do linkedin com o perfil "Augusto Henrique"

Scenario: CT12 - Validar navegação para tela publica de documentação
Given estou na tela principal de login de usuário
When quando clico no textlink button "Docs"
Then será direcinado para rota de documentação "swagger"

Scenario: CT13 - Validar navegação para tela publica de contato
Given estou na tela principal de login de usuário
When quando clico no text button "Entre em contato"
Then será direcionado para tela de contato

# ---------------- Módulo: Cadastro ----------------
Feature: Cadastro de usuário

# Dominio
Scenario: CT14 - Validar campo nome com um atributo valido
Given 
When 
Then 

Scenario: CT15 - Validar campo email com um atributo valido
Given
When
Then

Scenario: CT16 - Validar campo senha com um atributo superior a 8 caracteres
Given
When
Then

Scenario: CT17 - Validar campo comfirmar senha com um registro valido
Given
When
Then

Scenario: CT18 - Validar mensagem campo nome vazio
Given
When
Then "Preencha nome"

Scenario: CT19 - Validar mensagem campo email vazio
Given
When
Then "Preencha e-mail"

Scenario: CT20 - Validar mensagem campo senha vazio
Given
When
Then "Preencha senha"

Scenario: CT21 - Validar mensagem campo Confirmar senha vazio
Given
When
Then

Scenario: CT22 - Validar mensagem campo senha com digitos inferior a 8 caracteres
Given
When
Then "A senha deve ter pelo menos 8 caracteres."

Scenario: CT23 - Validar mensagem campo Confirmar senha com atributo diferente ao do campo Senha
Given
When
Then "A confirmação não corresponde à senha."

# Funcional
Scenario: CT24 - Validar mostrar senha
Given
When
Then

Scenario: CT25 - Validar ocultar senha.
Given
When
Then

Scenario: CT26 - Validar navegação de retorno para tela principal publica
Given
When
Then

Scenario: CT27 - Validar criação de conta
Given
When
Then


# ---------------- Módulo: Projetos ----------------
Scenario: CT28 - Validar cadastro de projeto
Given
When
Then

Scenario: CT29 - Validar delete de projeto.
Given
When
Then

Scenario: CT30 - Validar Listagem de tarefas em quadro kanban
Given
When
Then

# ---------------- Módulo: Tarefas ----------------
# Dominio/Funcional
Scenario: CT31 - Validar cadastro de tarefa
Given
When
Then

Scenario: CT32 - Validar campo titulo de até 160 caracteres
Given
When
Then

Scenario: CT33 - Validar selector na listagem de categorias combobox
Given
When
Then

Scenario: CT34 - Validar selector na listagem de usuário responsável
Given
When
Then

Scenario: CT35 - Validar campo prazo com data valida
Given
When
Then

Scenario: CT36 - Validar selector na listagem de Status
Given
When
Then

Scenario: CT37 - Validar selector na listagem de Criticidade
Given
When
Then

Scenario: CT38 - Validar campo informações de tarefa com até 5000 caracteres
Given
When
Then

Scenario: CT39 - Validar inclusão de titulo valido para cheklist
Given
When
Then

Scenario: CT40 - Validar listagem de checklist
Given
When
Then

Scenario: CT41 - Validar remoção de um checklist
Given
When
Then

Scenario: CT42 - Validar inclusão de titulo valido para etiqueta
Given
When
Then

Scenario: CT43 - Validar inclusão de etiqueta que já esteja inserida
Given
When
Then

Scenario: CT44 - Validar remoção de etiqueta
Given
When
Then

Scenario: CT45 - Validar inclusão de arquivo em anexo de até 5mb
Given
When
Then

Scenario: CT46 - Validar visualização de anexo
Given
When
Then

Scenario: CT47 - Validar download de anexo
Given
When
Then

Scenario: CT48 - Validar remoção de anexo
Given
When
Then

Scenario: CT49 - Validar campo descrição com até 5000 caracteres
Given
When
Then

Scenario: CT50 - Validar cadastro de tarefa
Given
When
Then

Scenario: CT51 - Validar cancelamento de cadastro.
Given
When
Then

Scenario: CT52 - Validar busca por tarefa
Given
When
Then

Scenario: CT53 - Validar busca por tarefa
Given
When
Then


Scenario: CT54 - Validar remoção de tarefa
Given 
When 
Then 

# ---------------- Módulo: Dashboard ----------------
# Funcional
Scenario: CT55 - Validar Dashboard indicador de projetos
Given 
When 
Then 

Scenario: CT56 - Validar Dashboard indicador de tarefas
Given 
When 
Then 

Scenario: CT57 - Validar Dashboard indicador de tarefas em andamento
Given 
When 
Then 

Scenario: CT58 - Validar Dashboard indicador de tarefas concluídas
Given 
When 
Then 

Scenario: CT59 - Validar busca de tarefas
Given 
When 
Then 

Scenario: CT60 - Validar busca de tarefas por projeto
Given 
When 
Then 

Scenario: CT61 - Validar navegação por projetos recentes
Given 
When 
Then 

Scenario: CT62 - Validar navegação kaban por via tarefa 
Given 
When 
Then 

Scenario: CT63 - Validar navegação editar por via tarefa 
Given 
When 
Then 

# ---------------- Módulo: Meu perfil ----------------
# Funcional
Scenario: CT64 - Validar alteração de nome de demonstração
Given 
When 
Then 

Scenario: CT65 - Validar alteração de senha
Given 
When 
Then 

Scenario: CT66 - Validar textlink mostrar senhas
Given 
When 
Then 

Scenario: CT67 - Validar limpar campos de alteração de senha
Given 
When 
Then 

Scenario: CT68 - Validar compartilhamento de projeto com usuário cadastrado
Given 
When 
Then 

Scenario: CT69 - Validar compartilhamento de projeto com usuário não cadastrado
Given 
When 
Then 

# ---------------- Módulo: Projeto Kanban ----------------
# Funcional
Scenario: CT70 - Validar movimentação de tarefa entre colunas
Given estou na tela inicial de usuário
And seleciono um projeto
And acesso o quadro Kanban deste projeto
And existe uma tarefa na coluna "Backlog"
When arrasto a tarefa sequencialmente entre as colunas:
        | Em andamento |
        | Revisão      |
        | Concluído    |
Then a tarefa deverá ser exibida na coluna de destino
And não deverá ser exibida na coluna anterior
And seu status deverá ser atualizado a cada movimentação

Scenario: CT71 - Validar informações desta tarefa
Given estou na tela inicial de usuário
And seleciono um projeto
And acesso o quadro Kanban deste projeto
And existe uma tarefa na coluna "Backlog"
When seleciono uma tarefa entre colunas
        | Backlog      |
        | Em andamento |
        | Revisão      |
        | Concluído    |
Then então o sistema irá trazer as informações desta tarefa

Scenario: CT72 - Validar seleção de item em checkbox em um Checklist
Given 
When 
Then 

Scenario: CT73 - Validar inclusão de comentário em uma tarefa 
Given 
When 
Then 

Scenario: CT74 - Validar listagem de anexos de uma tarefa
Given 
When 
Then 

Scenario: CT75 - Validar visualização de um anexo em uma tarefa
Given 
When 
Then 

Scenario: CT76 - Validar downlaod de anexos em uma tarefa
Given 
When 

# Melhoria continua
Scenario: CT77 - Validar inclusão de tarefa em entre colunas com button adicionar
Given 
When 

