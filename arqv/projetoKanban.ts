export type TarefaKanban = {
    nome: string;
    status: "pending" | "progress" | "review" | "done";
};

export const projetoKanban = {
    nome: "Portal do Cliente",
    tarefas: [
        { nome: "Criar filtros de pedidos", status: "pending" },
        { nome: "Exportar histórico em PDF", status: "pending" },
        { nome: "Configurar alertas de entrega", status: "pending" },
        { nome: "Implementar busca de pedidos", status: "progress" },
        { nome: "Exibir detalhes do pedido", status: "progress" },
        { nome: "Adaptar menu para celular", status: "progress" },
        { nome: "Validar recuperação de senha", status: "review" },
        { nome: "Revisar edição de perfil", status: "review" },
        { nome: "Montar tela de login", status: "done" },
        { nome: "Criar formulário de cadastro", status: "done" },
    ] satisfies TarefaKanban[],
};