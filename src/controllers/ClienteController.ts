import { ClienteRepository } from "../repositories/ClienteRepository";
import * as readline from 'readline';

export class ClienteController {
    private repository: ClienteRepository;

    constructor() {
        this.repository = new ClienteRepository();
    }

    async cadastrar(rl: readline.Interface): Promise<void> {
        return new Promise((resolve) => {
            console.log('\n🤝 --- CADASTRAR NOVO CLIENTE ---');

            rl.question('Nome do Cliente: ', (nome) => {
                rl.question('Email do Cliente: ', (email) => {
                    rl.question('Telefone (ex: 1199999-9999): ', async (telefone) => {
                        try {
                            const novoCliente = await this.repository.criar({ nome, email, telefone });
                            console.log(`✅ Cliente "${novoCliente.nome}" cadastrado com sucesso!`);
                        } catch (error) {
                            console.log('❌ Erro ao cadastrar cliente.');
                        }
                        resolve();
                    });
                });
            });
        });
    }

    async listar(): Promise<void> {
        console.log('\n📋 --- LISTA DE CLIENTES ---');
        const cliente = await this.repository.listarTodos();
        console.table(cliente);
    }
}