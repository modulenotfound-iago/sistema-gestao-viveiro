import { abrirConexao } from '../database';
import { Usuario } from '../models/Usuario';

export class UsuarioRepository {

    // 1. CRIAR (Create)
    async criar(usuario: Usuario): Promise<Usuario> {
        const db = await abrirConexao();
        //Padrão criar com ativo (1).
        // O 'run' executa comandos que retornan dados (INSERT, UPDATE, DELETE)
        const resultado = await db.run(
            'INSERT INTO usuarios (nome, email, senha, ativo) VALUES (?, ?, ?, 1)',
            [usuario.nome, usuario.email, usuario.senha]
        );
        // Adicionamos o ID gerado ao objeto entes de devolver
        usuario.id = resultado.lastID;
        return usuario;
    }

    // 2. Buscar por Email (READ) - Útil para login
    async buscarPorEmail(email: string): Promise<Usuario | undefined> {
        const db = await abrirConexao();
        // Só permite login se ativo = 1.
        return db.get<Usuario>('SELECT * FROM usuarios WHERE email = ? AND ativo = 1', [email]);
    }

    // 3. Listar Todos (READ)
    async listarTodos(): Promise<Usuario[]> {
        const db = await abrirConexao();
        // Só mostra na lista quem está trabalhando (ativo = 1).
        return db.all<Usuario[]>('SELECT * FROM usuarios WHERE ativo = 1');
    }

    // 4. Excluir (Delete) - Caso precise apagar alguém. Porem fica salvo suas atividades de vendas mais o usuario não tera acesso ao sistema mais.
    async excluir(id: number): Promise<void> {
        const db = await abrirConexao();
        await db.run('UPDATE usuarios SET ativo = 0 WHERE id = ?', [id]);
    }

    // Buscar apenas usuários ATIVOS (ativo = 1)
    async buscarPorId(id: number): Promise<Usuario | undefined> {
        const db = await abrirConexao();
        return db.get<Usuario>('SELECT * FROM usuarios WHERE id = ? AND ativo = 1', [id]);
    }
}