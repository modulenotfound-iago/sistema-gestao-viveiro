import { UsuarioService } from "../services/UsuarioService";
import * as readline from 'readline'

export class UsuarioController {
    private service: UsuarioService;

    constructor() {
        this.service = new UsuarioService();
    }

    async cadastrar(rl: readline.Interface): Promise<void> {
        return new Promise((resolve) => {
            console.log('\n👤 --- CADASTRA NOVO USUÁRIO ---');

            rl.question('Digite o Nome: ', (nome) => {
                rl.question('Digite o Email: ', async (email) =>{
                    rl.question('Digite a Senha: ', async (senha) =>{

                        try {
                            console.log('⏳ Processando....');

                            const novoUsuario = await this.service.criarUsuario({
                                nome,
                                email,
                                senha
                            });

                            console.log(`\n✅ SUCESSO! Usuário ${novoUsuario.nome} criado com ID: ${novoUsuario.id}`);
                        } catch (error: any) {
                            console.log(`\n❌ ERRO: ${error.message}`);
                        }

                        resolve();
                    });
                });
            });
        });
    }

    async listar(): Promise<void> {
        console.log('\n👥 --- LISTA DE USUÁRIOS ---');
        const usuarios = await this.service.listarTodos();
        console.table(usuarios);
    }

    async excluir(rl: readline.Interface): Promise<void> {
        return new Promise((resolve) =>{
            console.log('\n🗑️ --- EXCLUIR USUÁRIO ---');

            // Listar antes.
            this.listar().then(() => {
                rl.question('\nDigite o ID do usuário que deseja EXCLUIR: ', async (idStr) => {
                    const id = parseInt(idStr);

                    try {
                        await this.service.excluirUsuariro(id);
                        console.log('✅ Usuário removido do sistema!');
                    } catch (error: any) {
                        console.log(`❌ Não foi possível excluir: ${error.message}`);
                        console.log('Dica: Se o usuário já fez vendas, o banco protege o histórico e não deixa apagar)');
                    }
                    resolve();
                });
            });
        });
    }
}

// Para não Aparecer a coluna senha no terminal OBS: PREFERIR MOSTRAR A COLUNA SENHA PARA FICAR EVIDENTE A CRIPTOGRAFIA!!!!!!!

/*async listar(): Promise<void> {
        console.log('\n👥 --- LISTA DE USUÁRIOS ---');
        const usuarios = await this.service.listarTodos();

        
        const usuariosSemSenha = usuarios.map(usuario => {
            return {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                data_criacao: usuario.data_criacao
                // Note que NÃO retorna a senha aqui
            };
        });

        console.table(usuariosSemSenha);
    } */