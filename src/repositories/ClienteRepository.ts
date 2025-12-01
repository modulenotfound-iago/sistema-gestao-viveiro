import { abrirConexao } from "../database";
import { Cliente } from "../models/Cliente";

export class ClienteRepository {

    async criar(cliente: Cliente): Promise<Cliente> {
        const db = await abrirConexao();
        const resultado = await db.run(
            'INSERT INTO clientes (nome, email, telefone) VALUES (?, ?, ?)',
            [cliente.nome, cliente.email, cliente.telefone]
        );
        cliente.id = resultado.lastID;
        return cliente;
    }

    async listarTodos(): Promise<Cliente[]> {
        const db = await abrirConexao();
        return db.all<Cliente[]>('SELECT * FROM clientes');
    }

    // Útil para a venda depois: Busca cliente pelo nome ou ID.
    async buscarPorTelefone(telefone: string): Promise<Cliente | undefined> {
        const db = await abrirConexao();
        return db.get<Cliente>('SELECT * FROM clientes WHERE telefone = ?', [telefone]);
    }
}