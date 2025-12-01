import { UsuarioRepository } from "../repositories/UsuarioRepository";
import { Usuario } from "../models/Usuario";
import bcrypt from 'bcrypt';
import { LogRepository } from "../repositories/LogRepository";

export class UsuarioService {
    private usuarioRepository: UsuarioRepository;

    constructor() {
        this.usuarioRepository = new UsuarioRepository;
    }

    // Regra de Negócio: Criar usuarios (com validação).
    async criarUsuario(dados: Usuario): Promise<Usuario> {

        // 1. Validação basica: Nome senha saço Obrigatórios.
        if (!dados.nome || !dados.senha || !dados.email) {
            throw new Error("❌ Campos obrigatórios faltando: Nome, Email ou Senha.");
        }

        // 2. Regra: Verificar se email já existe no Banco.
        const usuarioExistente = await this.usuarioRepository.buscarPorEmail(dados.email);

        if (usuarioExistente) {
            throw new Error("❌ Já existe um usuário cadastrado com esse e-mail!");
        }

        // 3. Se passou por tudo isso, aí sim o sistema grava!
        const senhaCriptografada = await bcrypt.hash(dados.senha, 10);

        // "Substitui" a senha original pela criptografada no objeto que vai para o banco.
        dados.senha = senhaCriptografada;

        const novoUsuario = await this.usuarioRepository.criar(dados);
        await LogRepository.registrar(1, `Cadastrou o usuário: ${novoUsuario.nome}`);
        
        return novoUsuario;
    }

    async listarTodos(): Promise<Usuario[]> {
        return await this.usuarioRepository.listarTodos();
    }

    async excluirUsuariro(id: number): Promise<void> {
        // Regra o Admin não pode ser apagado.
        if (id === 1) {
            throw new Error("🚫 O Usuário Administrador (ID 1) não pode ser excludo!");
        }

        await this.usuarioRepository.excluir(id);
    }
}