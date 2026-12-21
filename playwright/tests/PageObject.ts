export const PrincipalEmail= "tester@hotmail.com";
export const PrincipalPassword= "gutester123";
export const SecondEmail= "planner@hotmail.com";
export const SecondPassword= "gutplanner90";

// Painel principal publico
export const SiteGutPlanner= "https://planner.guttester.io/";
export const Notificacoes= "#notification-title"

export const Username= "#login-username";
export const Password= "#login-password";
export const ButtonEntrar= "#login-submit";
export const ButtonLogout = "#sidebar-logout";

export const UsernameError= "#username-error";
export const PasswordError= "#password-error";

export const RecuperarSenha= "#login-recovery";
export const CriarConta= "#login-signup";
export const Contato= "#login-contact";
export const NavbarGutPlanner= "#navbar-home"
export const NavbarGithub= "#navbar-github";
export const NavbarLinkedin= "#navbar-linkedin";
export const NavbarContact= "#navbar-contact";
export const NavbarDocs= "#navbar-docs";
export const NavbarGuttester= "#navbar-guttester";

// Cadastro User
export const CadastroName= "#cadastro-name";
export const CadastroEmail= "#cadastro-email";
export const CadastroSenha= "#cadastro-password";
export const CadastroConfirmarSenha= "#cadastro-confirmation";
export const CadastroNameError= "#cadastro-name-error";
export const CadastroEmailError= "#cadastro-email-error";
export const CadastroSenhaError= "#cadastro-password-error";
export const CadastroConfirmarSenhaError= "#cadastro-confirmation-error";

export const MostrarOcultarSenha= "#cadastro-password-toggle";
export const ButtonCadastro= "#cadastro-submit";
export const RetornarPrincipal= "#cadastro-login";

// Projetos
export const SidebarProcjetList= "#sidebar-project-list";
export const SidebarCreateProject= "#sidebar-create-project";
export const SidebarNameProject= "#sidebar-project-name";
export const Sidebarkanban= '[id^="sidebar-kanban-"]';
export const SidebarProjectToggle= '[id^="sidebar-project-toggle-"]';
export const SidebarDeleteProject= '[id^="sidebar-delete-project-"]';
export const SidebarDeleteConfirm= "#sidebar-delete-confirm";

export const ButtonSidebarProjectSave= "#sidebar-project-save";

// Kanban
export const KanbanTaskList= '[id^="project-task-"]';

export const KanbanBacklog= '[aria-label="Backlog"]';
export const KanbanProgress= '[aria-label="Em andamento"]';
export const KanbanReview= '[aria-label="Revisão"]';
export const KanbanDone= '[aria-label="Concluído"]';

export const KanbanBoard= "#project-kanban-board";
export const KanbanTask= "#project-task-";
export const KanbanTaskDrag= "#task-drag-";

// Tarefas
export const SidebarCreateTask= '[id^="sidebar-create-task-"]';

export const TarefaSearch= "#tasks-search";
export const TarefaCreate= "#tasks-create";
export const TarefaEdit= '[id^="task-edit-"]';
export const TarefaDelete= '[id^="task-delete-"]';
export const TarefaDeleteConfirm= "#task-delete-confirm";

export const TaskList= "#tasks-list";
export const TaskRow= '[id^="task-row-"]';

// Tarefas - Abertura do modal
export const ButtonCreateTask= "#tasks-create";
export const TaskModal= "#task-editor-dialog";
export const TaskModalTitle= "#task-editor-title";
export const ButtonTaskClose= "#task-editor-close";
export const TaskForm= "#task-editor-form";

// Tarefas - Dados principais
export const TaskTitle= "#editor-title";
export const TaskCategory= "#editor-category";
export const TaskAssignee= "#editor-assignee";
export const TaskDueDate= "#editor-dueDate";
export const TaskStatus= "#editor-status";
export const TaskPriority= "#editor-priority";
export const TaskInformation= "#editor-information";
export const TaskDescription= "#editor-description";

export const OpenInformation = 'summary:has-text("Informações da tarefa")';
export const OpenChecklist= 'summary:has-text("Checklist")';
export const OpenLabels= 'summary:has-text("Etiquetas")';
export const OpenAttachments= 'summary:has-text("Anexos")';
export const OpenDescription = 'summary:has-text("Descrição")';

// Tarefas - Tarefa vinculada (Categoria Bug)
export const TaskLinked= "#editor-linked-task";
export const ButtonTaskLinkedClear= "#editor-linked-clear";
export const TaskLinkedOptions= "#editor-linked-options";
export const TaskLinkedOption= '[id^="editor-linked-option-"]';

// Tarefas - Checklist
export const TaskChecklistTitle= "#editor-checklist-title";
export const ButtonTaskChecklistAdd= "#editor-add-checklist";
export const TaskChecklistCheckbox= 'input[type="checkbox"][id^="editor-check-"]';
export const TaskChecklistItem= '[id^="editor-check-title-"]';
export const TaskChecklistRemove= "#removeChecklist"

// Tarefas - Etiquetas
export const TaskLabels= "#editor-labels";
export const ButtonTaskLabelAdd= "#editor-label-add";

// Tarefas - Anexos
export const TaskFileInput= "#editor-file-input";
export const ButtonTaskAttachmentAdd= "#editor-attachment-add";

// Tarefas - Ações
export const ButtonTaskCancel= "#editor-cancel";
export const ButtonTaskSave= "#editor-save";

// Dashboard
export const DashIndicadorProjeto = "#indicator-projects p:first-of-type";
export const DashIndicadorTarefa = "#indicator-tasks p:first-of-type";
export const DashIndicadorAndamento = "#indicator-progress p:first-of-type";
export const DashIndicadorConcluido = "#indicator-done p:first-of-type";
export const ButtonDashTaskSearch= "#dashboard-task-search";
export const ButtonDashHome = "#dashboard-home";
export const DashProjectFilter = "#dashboard-project-filter";
export const DashProjectSelected = "#dashboard-project-filter option:checked";
export const DashTaskRow = '#dashboard-tasks li[id^="dashboard-task-"]';
export const DashTaskEmpty = '#dashboard-tasks li:has-text("Nenhuma tarefa encontrada.")';
export const ButtonDashRecentProject = '#dashboard-projects button[id^="dashboard-project-"]';
export const ButtonDashTaskKanban = 'a[id^="dashboard-task-kanban-"]';
export const ButtonDashTaskManage = 'a[id^="dashboard-task-manage-"]';

// Perfil
export const PerfilToggle= "#user-profile-toggle";
export const ButtonMeuPerfil= "#user-my-profile";
export const PerfilMenu= "#user-profile-menu";
export const NamePerfilEditor= "#profile-name";
export const ButtonPerfilSave= "#profile-save";
export const PerfilAccountForm = "#profile-account-form";
export const PerfilEmail = "#profile-email";

// Perfil - Segurança e senha
export const OpenSeguranca = 'summary:has-text("Segurança e senha")';
export const PerfilPasswordForm = "#profile-password-form";
export const PerfilPasswordHelp = "#password-help";
export const PerfilSenhaAtual = "#profile-currentPassword";
export const PerfilNovaSenha = "#profile-newPassword";
export const PerfilConfirmarSenha = "#profile-confirmPassword";
export const ButtonPerfilMostrarSenhas = "#profile-password-visibility";
export const ButtonPerfilLimparSenhas = "#profile-password-clear";
export const ButtonPerfilAlterarSenha = "#profile-change-password";
export const PerfilSenhaFeedback = "#password-feedback";

// Perfil - Compartilhar projeto
export const PerfilConviteForm = "#project-invite-form";
export const PerfilConviteProjeto = "#invite-project";
export const PerfilConviteEmail = "#invite-email";
export const ButtonPerfilRegistrarConvite = "#invite-create-draft";
export const PerfilConvitePendente = 'li:has(button[id^="invite-remove-"])';
export const ButtonPerfilRemoverConvite = '[id^="invite-remove-"]';
export const PerfilConviteErro = 'app-meu-perfil [role="alert"], #notification-message';




export const k= "#";
