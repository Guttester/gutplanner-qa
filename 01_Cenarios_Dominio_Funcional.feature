Feature: GutPlanner - Cenários de Domínio e Funcionais
# ---------------- Módulo: Autenticação ----------------
Rule: Autenticação

# Dominio
Scenario: CT01 - Validar campo de e-mail com formato válido
Given estou na tela de login de usuário
When preencho o campo de e-mail com "usuario@example.com"
Then a mensagem "Informe um e-mail válido." não deve ser exibida

Scenario: CT02 - Validar campo de senha com atributo valido
Given estou na tela principal de login de usuário
When preencho o campo de senha com algum atributo
Then a mensagem "Informe sua senha." não deve ser exibida

Scenario: CT03 - Validar campo de e-mail com formato inválido
Given estou na tela principal de login de usuário
When preencho o campo de e-mail com: 
        | usuarioexample.com |
        | Vazio              |
Then deve mostrar a mensagem "Informe um e-mail válido."

Scenario: CT04 - Validar campo com senha vazia.
Given estou na tela principal de login de usuário
When clico no campo e retiro foco dele
Then deve mostrar a mensagem "Informe sua senha."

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
Rule: Cadastro de usuário

# Dominio
Scenario: CT14 - Validar campo nome com um atributo valido
Given estou na tela de cadastro de usuário
When clico e preencho o campo nome com "Algum nome"
Then a mensagem "Preencha nome" não deve aparecer

Scenario: CT15 - Validar campo de e-mail com formato válido
Given estou na tela de cadastro de usuário
When preencho o campo de e-mail com "usuario@example.com"
Then a mensagem "Preencha e-mail." não deve ser exibida

Scenario: CT16 - Validar campo senha com um atributo superior a 8 caracteres
Given estou na tela de cadastro de usuário
When clico e preencho o campo senha com "A12345678"
Then a mensagem "Preencha senha" não deve aparecer

Scenario: CT17 - Validar campo comfirmar senha com atributo identico ao campo senha
Given estou na tela de cadastro de usuário
And clico e preencho o campo senha com "A12345678"
When preencho o campo Confirmar senha com "A12345678"
Then a mensagem "A confirmação não corresponde à senha." não deve aparecer

Scenario: CT18 - Validar mensagem campo nome vazio
Given estou na tela de cadastro de usuário
When clico no campo nome e retiro foco
Then a mensagem "Preencha nome" deve aparecer

Scenario: CT19 - Validar mensagem campo email vazio
Given estou na tela de cadastro de usuário
When clico no campo email e retiro foco
Then a mensagem "Preencha e-mail" deve aparecer

Scenario: CT20 - Validar mensagem campo senha vazio
Given estou na tela de cadastro de usuário
When clico no campo senha e retiro foco
Then a mensagem "Preencha senha" deve aparecer

Scenario: CT21 - Validar mensagem campo Confirmar senha vazio
Given estou na tela de cadastro de usuário
When clico no campo confirmar senha e retiro foco
Then a mensagem "Preencha confirmação da senha." não deve aparecer

Scenario: CT22 - Validar mensagem campo senha com digitos inferior a 8 caracteres
Given estou na tela de cadastro de usuário
When clico e preencho o campo senha infernior a 8 caracteres com "A12345"
Then a mensagem "A senha deve ter pelo menos 8 caracteres." deve aparecer

Scenario: CT23 - Validar mensagem campo Confirmar senha com atributo diferente ao do campo Senha
Given estou na tela de cadastro de usuário
When clico e preencho o campo confirmar com senha 
        | "A12345678" |
Then a mensagem "A confirmação não corresponde à senha." deve aparecer

# Funcional
Scenario: CT24 - Validar mostrar senha
Given estou na tela de cadastro de usuário
And visualizo função "mostrar senhas"
When clico no textLink mostrar senhas
Then os campos "senha" e "confirmar senha", em que estão inseridos valores será exibidos

Scenario: CT25 - Validar ocultar senha.
Given estou na tela de cadastro de usuário
And clico no button mostra senhas
And visualizo função "Ocultar senhas"
When clico neste textLink
Then os campos "senha" e "confirmar senha", em que estão inseridos valores, serão ocultados

Scenario: CT26 - Validar navegação de retorno para tela principal publica
Given estou na tela de cadastro de usuário
And visualizo função "Voltar para entrar"
When clico neste textLink
Then irá retornar para tela principal de login

Scenario: CT27 - Validar criação de conta
Given estou na tela de cadastro de usuário
And preencho todos o campos de cadastro de usuário
And Visualizo button "Criar conta"
When clico neste button
Then será cadastrado meu usuário no sistema gutplanner

# ---------------- Módulo: Projetos ----------------
Rule: Gerencimento de projetos

Scenario: CT28 - Validar cadastro de projeto
Given que estou logado com usuário cadastrado
And estou na rota inicial do portal "User"
And visualizo função "+ Adicionar Projeto"
When clico neste text link
And preencho o campo do titulo do nome do projeto 
And clico no button adicionar
Then será cadastrado o projeto
And não deve mostrar mensagem "Informe um nome com até 80 caracteres."

Scenario: CT29 - Validar delete de projeto.
Given que estou logado com usuário cadastrado
And estou na rota inicial do portal "User"
And nas opções do canto esquerdo de usuário, lista todos projetos cadastrados
When clico em cima de um projeto alvo listado
And visualizo a função "Deletar projeto"
And clico em deletar
Then irá mostrar uma mensagem de informe os acordos para confirmar a exclusão do projeto
And clico no button "Sim, deletar projeto"
And não será exibido no canto esquerdo o projeto alvo

Scenario: CT30 - Validar Listagem de tarefas em quadro kanban
Given que estou logado com usuário cadastrado
And estou na rota inicial do portal "User"
And nas opções do canto esquerdo de usuário, lista todos projetos cadastrados
When clico em cima de um projeto alvo listado
And visualizo a função Kanban
And clico neste textLink
Then será direcionado para o route Kanban deste projeto
And Visualizo todas as tarefas diante  entre colunas

# ---------------- Módulo: Tarefas ----------------
Rule: Gerencimento de tarefas

# Dominio/Funcional
Scenario: CT31 - Validar cadastro de tarefa
Given que estou logado no portal User com usuário cadastrado
And cadastro um projeto
And estou na tela de tarefas
When clico no button "+"
And preencho todos campos
And clico em salvar tarefa
Then será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT32 - Validar campo titulo de até 160 caracteres
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Dados de tarefa"
When preencho o campo "titulo" com caracteres valido de até 160 caracteres
And clico em salvar tarefa
Then será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT33 - Validar selector na listagem de categorias combobox
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Dados de tarefa"
When seleciono uma categoria neste combobox
And preencho campo titulo
And clico em salvar tarefa
Then será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT34 - Validar selector na listagem de usuário responsável
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Dados de tarefa"
When seleciono um usuário responsável neste combobox
And preencho campo titulo
And clico em salvar tarefa
Then será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT35 - Validar campo prazo com data valida
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Dados de tarefa"
When seleciono uma data valida para o campo prazo
And preencho campo titulo
And clico em salvar tarefa
Then será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT36 - Validar selector na listagem de Status
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Dados de tarefa"
When seleciono um status neste combobox
And preencho campo titulo
And clico em salvar tarefa
Then será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT37 - Validar selector na listagem de Criticidade
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Dados de tarefa"
When seleciono uma criticadidade neste combobox
And preencho campo titulo
And clico em salvar tarefa
Then será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT38 - Validar campo informações de tarefa com até 5000 caracteres
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Informações da Tarefa"
When preencho com informações no campo input
And preencho campo titulo
And clico em salvar tarefa
Then será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT39 - Validar inclusão de titulo valido para cheklist
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Checklist"
When preencho com um item de critério e etapa de clico desta tarefa
And clico em Adicionar
Then irá adicionar este novo item checklist
And preencho campo titulo
And clico em salvar tarefa
And será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT40 - Validar listagem de checklist
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Checklist"
When preencho vários itens de critério e etapa de clico desta tarefa
And clico em Adicionar
Then será listado todos itens adicionados a esta tarefa
And preencho campo titulo
And clico em salvar tarefa
And será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT41 - Validar remoção de um checklist
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Checklist"
When preencho vários itens de critério e etapa de clico desta tarefa
And clico em Adicionar
And clico em remover no item recente adicionado
Then será removido este item recém adicionado
And preencho campo titulo
And clico em salvar tarefa
And será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT42 - Validar inclusão de titulo valido para etiqueta
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Etiquetas"
When preencho o campo com uma etiqueta nova
And clico em Adicionar
Then será adicionado esta nova etiqueta
And preencho campo titulo
And clico em salvar tarefa
And será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT43 - Validar inclusão de etiqueta que já esteja inserida
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Etiquetas"
When preencho o campo com uma etiqueta já existente
And clico em Adicionar
Then não deverá permitir essa inclusão
And preencho campo titulo
And clico em salvar tarefa
And será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT44 - Validar remoção de etiqueta
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Etiquetas"
When preencho o campo com uma etiqueta já existente
And clico em Adicionar
And clico em remover etiqueta no button "x" da etiqueta
Then será removido está etiqueta para esta tarefa
And preencho campo titulo
And clico em salvar tarefa
And será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT45 - Validar inclusão de arquivo em anexo de até 5mb
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Anexos"
When clico no button "+"
And seleciono arquivos de até 5mb:
        | PDF  |
        | PNG  |
        | JPEG |
Then o arquivo será incluso com sucesso
And preencho campo titulo
And clico em salvar tarefa
And será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT46 - Validar visualização de anexo
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Anexos"
When clico no button "+"
And seleciono arquivos de até 5mb:
        | PDF  |
        | PNG  |
        | JPEG |
Then o arquivo será incluso com sucesso
And clico em visualizar arquivo
And mostrará a exibição deste arquivo em outra aba ou baixados

Scenario: CT47 - Validar download de anexo
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Anexos"
When clico no button "+"
And seleciono arquivos de até 5mb:
        | PDF  |
        | PNG  |
        | JPEG |
Then o arquivo será incluso com sucesso
And clico em baixar
And o arquivo será baixado

Scenario: CT48 - Validar remoção de anexo
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Anexos"
When clico no button "+"
And seleciono arquivos de até 5mb:
        | PDF  |
        | PNG  |
        | JPEG |
Then o arquivo será incluso com sucesso
And clico no button icon lixeira
And o arquivo adicionado na listagem deve ser removido

Scenario: CT49 - Validar campo descrição com até 5000 caracteres
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
And expando "Descrição"
When preencho o campo com descrição de até 5000 caracteres
Then clico em salvar tarefa
And será cadastrado essa tarefa para este projeto
And será exibida está tarefa recém cadastrada no route deste projeto:{Id}

Scenario: CT50 - Validar cancelamento de cadastro de tarefa.
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
And cliquei na função "+"
When clico em "Cancelar" cadastro de tarefa
Then o modal será fechado com a listagem de tarefas route deste projeto:{Id}

Scenario: CT51 - Validar busca por tarefa
Given que estou logado no portal User com usuário cadastrado
And cadastro um novo projeto
And estou na tela de tarefas deste projeto
When digito um titulo de tarefa pré existente.
Then a tarefa será filtrada com o titulo correspondente

Scenario: CT52 - Validar update de tarefa
Given que estou logado no portal User com usuário cadastrado
And cadastro um projeto
And estou na tela de tarefas
And visualizo a função "Lápis"
When clico neste icon button 
And atribuo ao devidos campos com valores atualizados
And clico em salvar tarefa
Then será atualizado essa tarefa para este projeto
And será exibida está tarefa recém atualizada no route deste projeto:{Id}

Scenario: CT53 - Validar remoção de tarefa
Given que estou logado no portal User com usuário cadastrado
And cadastro um projeto
And estou na tela de tarefas
And visualizo a função "lixeira"
When clico neste icon button 
Then o sistema irá mostrar um campo de confirmação de exclusão
And clico em "Excluir"
And o tarefa será excluída na listagem de tarefas route deste projeto:{Id}

# ---------------- Módulo: Dashboard ----------------
Rule: Visualização Dashboard

# Funcional
Scenario: CT54 - Validar Dashboard indicador de projetos
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user"
        | ou clico no button "Dashboard" no topo direito. |
And possuo projetos com tarefas cadastradas
When o Dashboard é carregado
Then o sistema irá exibir a quantidade de projetos existentes na conta do usuário

Scenario: CT55 - Validar Dashboard indicador de tarefas
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
And possuo projetos com tarefas cadastradas
When o Dashboard é carregado
Then o sistema irá exibir a quantidade de "tarefas" existentes na conta do usuário

Scenario: CT56 - Validar Dashboard indicador de tarefas em andamento
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
And possuo projetos com tarefas cadastradas
When o Dashboard é carregado
Then o sistema irá exibir a quantidade de "tarefas em andamento" existentes na conta do usuário

Scenario: CT57 - Validar Dashboard indicador de tarefas concluídas
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
And possuo projetos com tarefas cadastradas
When o Dashboard é carregado
Then o sistema irá exibir a quantidade de "tarefas concluídas" existentes na conta do usuário

Scenario: CT58 - Validar busca de tarefas
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
And possuo projetos com tarefas cadastradas
And visualizo campo busca e se estou em "Todos os projetos"
When preencho com titulo no campo de busca uma tarefa existente
Then irá exibir a tarefa na listagem
And não deve parecer "Nenhuma tarefa encontrada."

Scenario: CT59 - Validar busca de tarefas por projeto
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
And possuo projetos com tarefas cadastradas
And seleciono um projeto existente
And visualizo campo busca
When preencho com titulo no campo de busca uma tarefa existente
Then será exibida a tarefa correspondente na listagem
And não devem ser exibidas tarefas pertencentes a outros projetos
And não deve ser exibida a mensagem "Nenhuma tarefa encontrada."

Scenario: CT60 - Validar navegação por projetos recentes
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
And possuo projetos cadastrados
When clico no icon button seta de navegação
Then serei direcionado para route pertencente ao projeto da tela kanban

Scenario: CT61 - Validar navegação kaban por via tarefa 
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
And possuo projetos com tarefas cadastradas
When clico no icon button do kanban
Then serei direcionado para route pertencente ao projeto kanban da tarefa alvo

Scenario: CT62 - Validar navegação editar por via tarefa 
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user" ou acesso pelo button "Dashboard"
And possuo projetos com tarefas cadastradas
When clico no icon button do "lápis"
Then serei direcionado para route pertencente ao projeto pra edição da tarefa alvo

# ---------------- Módulo: Meu perfil ----------------
Rule:  Meu Perfil

# Funcional
Scenario: CT63 - Validar alteração de nome de demonstração
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user"
And Acesso opções de usuário "Nickname"
And clico em "Meu Perfil"
When preencho nome com outro valor
And clico em "Salvar nome na demonstração"
Then o nome de usuário será atualizado

Scenario: CT64 - Validar alteração de senha
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user"
And Acesso opções de usuário "Nickname"
And clico em "Meu Perfil"
And expando "Segurança e Senha"
When preencho os campos:
        | Senha Atual          |
        | Nova Senha           |
        | Confirmar nova senha |
And clico no button "Alterar senha"
Then deverá alterar senha
And não poderá exibir "A nova senha deve ter pelo menos 8 caracteres."
And não poderá exibir "A confirmação não corresponde à nova senha."

Scenario: CT65 - Validar textlink mostrar senhas
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user"
And Acesso opções de usuário "Nickname"
And clico em "Meu Perfil"
And expando "Segurança e Senha"
When preencho os campos:
        | Senha Atual          |
        | Nova Senha           |
        | Confirmar nova senha |
And clico no textLink "Mostrar Senhas"
Then os campos de alteração de senha será exposto ao usuário os valores inseridos

Scenario: CT66 - Validar limpar campos de alteração de senha
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user"
And Acesso opções de usuário "Nickname"
And clico em "Meu Perfil"
When preencho os campos:
        | Senha Atual          |
        | Nova Senha           |
        | Confirmar nova senha |
And clico no textLink "Mostrar Senhas"
Then os campos de senha estão limpos

Scenario: CT67 - Validar compartilhamento de projeto com usuário cadastrado
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user"
And acesso opções de usuário "Nickname"
And clico em "Meu Perfil"
And possuo projetos cadastrados
When seleciono um projeto para compartilhamento
And informo o e-mail de um usuário cadastrado
And confirmo o compartilhamento
Then o sistema irá compartilhar o projeto com o usuário informado
And o usuário deverá possuir acesso ao projeto compartilhado


Scenario: CT68 - Validar compartilhamento de projeto com usuário não cadastrado
Given que estou logado no portal User com usuário cadastrado
And estou na rota inicial "/user"
And acesso opções de usuário "Nickname"
And clico em "Meu Perfil"
And possuo projetos cadastrados
When seleciono um projeto para compartilhamento
And informo o e-mail de um usuário não cadastrado
And confirmo o compartilhamento
Then o sistema deverá informar que o usuário não está cadastrado
And não deverá realizar o compartilhamento do projeto

# ---------------- Módulo: Projeto Kanban ----------------
Rule: Gerenciamento Kanban

# Funcional
Scenario: CT69 - Validar movimentação de tarefa entre colunas
Given que estou logado no portal User com usuário cadastrado
And possuo projetos com tarefas cadastradas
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

Scenario: CT70 - Validar informações desta tarefa
Given que estou logado no portal User com usuário cadastrado
And possuo projetos com tarefas cadastradas
And seleciono um projeto
And acesso o quadro Kanban deste projeto
And existe uma tarefa na coluna "Backlog"
When seleciono uma tarefa entre colunas
        | Backlog      |
        | Em andamento |
        | Revisão      |
        | Concluído    |
Then então o sistema irá trazer as informações desta tarefa

Scenario: CT71 - Validar seleção de item em checkbox em um Checklist
Given que estou logado no portal User com usuário cadastrado
And possuo projetos com tarefas cadastradas
And seleciono um projeto
And acesso o quadro Kanban deste projeto
And existe uma tarefa na coluna "Backlog"
When seleciono uma tarefa entre colunas
        | Backlog      |
        | Em andamento |
        | Revisão      |
        | Concluído    |
Then então o sistema irá trazer as informações desta tarefa
And marco os itens no checklist
And será exibida uma barra de progresso indicando a quantidade de critérios e etapas do ciclo já concluídos nesta tarefa

Scenario: CT72 - Validar inclusão de comentário em uma tarefa 
Given que estou logado no portal User com usuário cadastrado
And possuo projetos com tarefas cadastradas
And seleciono um projeto
And acesso o quadro Kanban deste projeto
And existe uma tarefa na coluna "Backlog"
When seleciono uma tarefa entre colunas
        | Backlog      |
        | Em andamento |
        | Revisão      |
        | Concluído    |
Then 

Scenario: CT73 - Validar listagem de anexos de uma tarefa
Given que estou logado no portal User com usuário cadastrado
And possuo projetos com tarefas cadastradas
And seleciono um projeto
And acesso o quadro Kanban deste projeto
And existe uma tarefa na coluna "Backlog"
When seleciono uma tarefa entre colunas
        | Backlog      |
        | Em andamento |
        | Revisão      |
        | Concluído    |
Then 

Scenario: CT74 - Validar visualização de um anexo em uma tarefa
Given que estou logado no portal User com usuário cadastrado
And possuo projetos com tarefas cadastradas
And seleciono um projeto
And acesso o quadro Kanban deste projeto
And existe uma tarefa na coluna "Backlog"
When seleciono uma tarefa entre colunas
        | Backlog      |
        | Em andamento |
        | Revisão      |
        | Concluído    |
And em anexos clico em visualizar
Then o arquivos será exibido em outra aba ou baixado conforme configuração do navegador

Scenario: CT75 - Validar downlaod de anexos em uma tarefa
Given que estou logado no portal User com usuário cadastrado
And possuo projetos com tarefas cadastradas
And seleciono um projeto
And acesso o quadro Kanban deste projeto
And existe uma tarefa na coluna "Backlog"
When seleciono uma tarefa entre colunas
        | Backlog      |
        | Em andamento |
        | Revisão      |
        | Concluído    |
And em anexos clico em baixar
Then o arquivo será baixado e aberto conforme configuração do navegador

Scenario: CT76 - Validar logout do usuário
Given que estou logado no portal User com usuário cadastrado
When clico no button "Sair"
Then o sistema deverá encerrar a sessão do usuário
And redirecionar para a página de login
And não permitir o acesso às funcionalidades restritas do portal User sem uma nova autenticação

# Melhoria continua - Com ajuste a ser feito
Scenario: CT77 - Validar inclusão de tarefa em entre colunas com button adicionar
Given 
When 