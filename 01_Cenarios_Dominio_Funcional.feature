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
When quando clico na button "entrar"
Then será direcionado para tela principal de usuário

Scenario: CT06 - Validar navegação para tela principal publica "GutPlanner"
Given estou na tela de "Contato" | "Docs"
When quando clico na logo textlink button "GutPlanner"
Then será direcionado para tela principal de usuário

Scenario: CT07 - Validar navegação para site portifolio externo
Given estou na tela principal de login de usuário
When quando clico no textlink button "GuTester"
Then será direcinado para site hub www.guttester.io

Scenario: CT08 - Validar navegação para site de perfil github
Given estou na tela principal de login de usuário
When quando clico no button com icone do github
Then será direcinado para site do github com o perfil "GutTester"

Scenario: CT09 - Validar navegação para site de perfil Linkedin
Given estou na tela principal de login de usuário
When quando clico no button com icone do Linkedin
Then será direcinado para site do linkedin com o perfil "Augusto Henrique"

Scenario: CT10 - Validar navegação para tela publica de documentação
Given estou na tela principal de login de usuário
When quando clico no textlink button "Docs"
Then será direcinado para rota de documentação "swagger"

Scenario: CT11 - Validar navegação para tela publica de contato
Given estou na tela principal de login de usuário
When quando clico no text button "Entre em contato"
Then será direcionado para tela de contato


# ---------------- Módulo: Cadastro ----------------
Feature: Cadastro de usuário

# Dominio
Scenario: CT12 - Validar campo nome com um atributo valido
Given
When
Then

Scenario: CT13 - Validar campo email com um atributo valido
Given
When
Then

Scenario: CT14 - Validar campo senha com um atributo superior a 8 caracteres
Given
When
Then

Scenario: CT15 - Validar campo comfirmar senha com um registro valido
Given
When
Then

Scenario: CT16 - Validar mensagem campo nome vazio
Given
When
Then "Preencha nome"

Scenario: CT17 - Validar mensagem campo email vazio
Given
When
Then "Preencha e-mail"

Scenario: CT18 - Validar mensagem campo senha vazio
Given
When
Then "Preencha senha"

Scenario: CT19 - Validar mensagem campo Confirmar senha vazio
Given
When
Then

Scenario: CT20 - Validar mensagem campo senha com digitos inferior a 8 caracteres
Given
When
Then "A senha deve ter pelo menos 8 caracteres."

Scenario: CT21 - Validar mensagem campo Confirmar senha com atributo diferente ao do campo Senha
Given
When
Then "A confirmação não corresponde à senha."

# Funcional
Scenario: CT22 - Validar mostrar senha
Given
When
Then

Scenario: CT23 - Validar ocultar senha.
Given
When
Then

Scenario: CT24 - Validar navegação de retorno para tela principal publica
Given
When
Then

Scenario: CT25 - Validar criação de conta
Given
When
Then


# ---------------- Módulo: Projetos ----------------
Scenario: CT26 - Validar cadastro de projeto
Given
When
Then

Scenario: CT27 - Validar delete de projeto.
Given
When
Then

Scenario: CT28 - Validar Listagem de tarefas em quadro kanban
Given
When
Then


# ---------------- Módulo: Tarefas ----------------
# Dominio/Funcional
Scenario: CT29 - Validar cadastro de tarefa
Given
When
Then

Scenario: CT30 - Validar campo titulo de até 160 caracteres
Given
When
Then

Scenario: CT31 - Validar selector na listagem de categorias combobox
Given
When
Then

Scenario: CT32 - Validar selector na listagem de usuário responsável
Given
When
Then

Scenario: CT33 - Validar campo prazo com data valida
Given
When
Then

Scenario: CT34 - Validar selector na listagem de Status
Given
When
Then

Scenario: CT35 - Validar selector na listagem de Criticidade
Given
When
Then

Scenario: CT36 - Validar campo informações de tarefa com até 5000 caracteres
Given
When
Then

Scenario: CT37 - Validar inclusão de titulo valido para cheklist
Given
When
Then

Scenario: CT38 - Validar listagem de checklist
Given
When
Then

Scenario: CT39 - Validar remoção de um checklist
Given
When
Then

Scenario: CT40 - Validar inclusão de titulo valido para etiqueta
Given
When
Then

Scenario: CT41 - Validar inclusão de etiqueta que já esteja inserida
Given
When
Then

Scenario: CT42 - Validar remoção de etiqueta
Given
When
Then

Scenario: CT43 - Validar inclusão de arquivo em anexo de até 5mb
Given
When
Then

Scenario: CT44 - Validar visualização de anexo
Given
When
Then

Scenario: CT45 - Validar download de anexo
Given
When
Then

Scenario: CT46 - Validar remoção de anexo
Given
When
Then

Scenario: CT47 - Validar campo descrição com até 5000 caracteres
Given
When
Then

Scenario: CT48 - Validar cadastro de tarefa
Given
When
Then

Scenario: CT49 - Validar cancelamento de cadastro.
Given
When
Then

Scenario: CT50 - Validar busca por tarefa
Given
When
Then