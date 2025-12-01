import { PlantaRepository } from "../repositories/PlantaRepository";
import * as readline from 'readline';

export class PlantaController {
    private repository: PlantaRepository;

    constructor() {
        this.repository = new PlantaRepository();
    }
    
    async cadastrar(rl: readline.Interface): Promise<void> {
        return new Promise((resolve) => {
            console.log('\n🌿 --- CADASTRAR NOVA PLANTA ---');

            rl.question('Nome da planta: ', (nome) => {
                rl.question('Espécie: ', (especie) => {
                    rl.question('Preço (ex: 25.50): ', (precoStr) => {
                        rl.question('Quantidade: ', async (qtdStr) => {
                            rl.question('Cuidados (ex: Sol pleno): ', async (cuidados) => {

                                try {
                                    const novaPlanta = await this.repository.criar({
                                        nome,
                                        especie,
                                        preco: parseFloat(precoStr),
                                        quantidade: parseInt(qtdStr),
                                        cuidados
                                    });
                                    console.log(`✅ Planta "${novaPlanta.nome}" cadastrada com sucesso!`);
                                } catch (error) {
                                    console.log('❌ Erro ao cadastrar planta.');
                                }
                                resolve();
                            });
                        });
                    });
                });
            });
        });
    }

    async listar(): Promise<void> {
        console.log('\n📋 --- ESTOQUE DE PLANTAS ---');
        const plantas = await this.repository.listarTodas();
        console.table(plantas);
    }

    async editar(rl: readline.Interface): Promise<void> {
        return new Promise((resolve) => { 
            console.log('\n🔄 --- REPORT ESTOQUE / ALTERAR PREÇO ---');

            rl.question('ID da Planta: ', async (idStr) => {
                const id = parseInt(idStr);
                const plantaAtual = await this.repository.buscarPorId(id);

                if (!plantaAtual) {
                    console.log('❌ Planta não encontrada!');
                    resolve();
                    return;
                }

                console.log(`\n📝 Editando: ${plantaAtual.nome}`);
                console.log(`📦 Estoque Atual: ${plantaAtual.quantidade}`);
                console.log(`💰 Preço Atual: R$ ${plantaAtual.preco}`);
                console.log(' (Dica: Aperte ENTER sem digitar nada para manter o valor atual)');

                rl.question('Quantidade a ADICIONAR (+) (Digite 0 para mater): ', (qtdStr) => {
                    rl.question('Novo Preço (Digite 0 ou Enter para manter): ', async (precoStr) => {
                        
                        // Lógica Soma de estoque.
                        const qtdAdicional = qtdStr ? parseInt(qtdStr) : 0;
                        const novoQuantidadeFinal = plantaAtual.quantidade + qtdAdicional;

                        // Lógica de atulização de preço.
                        // Se digitar algo, usa o novo. Se der Enter ou 0, mantém o antigo.
                        const novoPrecoInput = precoStr ? parseFloat(precoStr) : 0;
                        const novoPrecoFinal = (novoPrecoInput > 0) ? novoPrecoInput : plantaAtual.preco;
                        try {
                            await this.repository.atualizar(id, {
                                ...plantaAtual, // Mantém nome, espécie e cuidados antigos
                                quantidade: novoQuantidadeFinal, // Grava a soma 
                                preco: novoPrecoFinal
                            });
                            console.log('✅ Planta atualizada com sucesso!');
                        } catch (error) {
                            console.log('❌ Erro ao atualizar.');
                        }
                        resolve(); 
                    });
                });
            });
        });
    }

    async excluir(rl: readline.Interface): Promise<void> {
        return new Promise((resolve) => {
            console.log('\n🗑️ --- EXCLUIR PLANTA ---');

            // Primeriramento listar para facilitar a vida do usuário
            this.listar().then(() => {
                rl.question('\nDigite o ID da planta que deseja EXCLUIR: ', async (idStr) => {
                    const id = parseInt(idStr);

                    try {
                        await this.repository.excluir(id);
                        console.log('✅ Planta removida do catálogo!');
                    } catch (error) {
                        console.log('❌ Não foi possível excluir. (Talvez ela já tenha vendas registradas?');
                    }
                    resolve();
                });
            });
        });
    }
}