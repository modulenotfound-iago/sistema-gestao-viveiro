import { abrirConexao } from "../database";

export class LogRepository {

    // Função estatica para não precisar da 'new LogRepository()' toda hora.
    // idUsuario"Quem fez a ação (ex: o vendedor logado).
    // acao: O que ele fez (ex: 'Cadastro Planta X').
    static async registrar(idUsuario: number, acao: string): Promise<void> {
        const db = await abrirConexao();

        try {
            await db.run(
                'INSERT INTO logs (usuario_id, acao) VALUES (?, ?)',
                [idUsuario, acao]
            );
            // Comentar o console.log par não poluir o terminal. Porém sabe que está gravando.
        } catch (error) {
            console.error('Falha ao registrar log:', error);
        }
    }

    async listarTodos(): Promise<any[]> {
        const db = await abrirConexao();
        return db.all(`
            SELECT logs.id, logs.acao, logs.data_hora, usuarios.nome as autor
            FROM logs
            JOIN usuarios ON logs.usuario_id = usuarios.id
            ORDER BY logs.data_hora DESC
        `);
    }
}