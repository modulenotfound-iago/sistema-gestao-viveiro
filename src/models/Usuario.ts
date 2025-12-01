// Modelo de Usuário
export interface Usuario {
    id?: number; // O '?' significa que o ID é opcional na criaçao ( basicamente o banco gera sozinho ).
    nome: string;
    email: string;
    senha: string;
    ativo?: number;
    data_criacao?: string;
}