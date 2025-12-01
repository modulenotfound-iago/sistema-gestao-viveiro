import * as readline from 'readline';
import { VendaRepository } from '../repositories/VendaRepository';
import { PlantaRepository } from '../repositories/PlantaRepository';
import { ClienteRepository } from '../repositories/ClienteRepository';
import { UsuarioRepository } from '../repositories/UsuarioRepository';
import { LogRepository } from '../repositories/LogRepository';
import { ItemVenda } from '../models/Venda';

export class VendaController {
    private vendaRepository: VendaRepository;
    private plantaRepository: PlantaRepository;
    private clienteRepository: ClienteRepository;
    private usuarioRepository: UsuarioRepository;

    constructor() {
        this.vendaRepository = new VendaRepository();
        this.plantaRepository = new PlantaRepository();
        this.clienteRepository = new ClienteRepository();
        this.usuarioRepository = new UsuarioRepository();
    }

    async realizarVenda(rl: readline.Interface): Promise<void> {
        return new Promise(async (resolve) => {
            console.log('\n🛒 --- NOVA VENDA ---');

            // 1. Quem é o cliente?
            rl.question('Informe o Telefone do Cliente: ', async (telefone) => {
                const clienteEncontrado = await this.clienteRepository.buscarPorTelefone(telefone);

                if (!clienteEncontrado) {
                    console.log('❌ Cliente não encontrado com este telefone!');
                    console.log('Dica: Cadastre o cliente antes na Opção 5.');
                    resolve();
                    return;
                }

                console.log(`✅ Cliente Identificado: ${clienteEncontrado.nome}`);
                const clienteId = clienteEncontrado.id! // Sistema ira pegar sozinho.

                //2. Quem está vendendo.
                rl.question('ID do Vendedor (Usuário): ', async (idUsuarioStr) => {
                    const usuarioId = parseInt(idUsuarioStr);
                   
                    // Verificação de segurança. 
                    const vendedor = await this.usuarioRepository.buscarPorId(usuarioId);

                    if (!vendedor) {
                        console.log('❌ Vendedor não encontrado ou INATIVO!');
                        console.log('🚫 Vendas só podem ser realizadas por funcionaros ativos.');
                        resolve();
                        return;
                    }
                    console.log(`👤 Vendedor Validado: ${vendedor.nome}`);

                    const itens: ItemVenda[] = [];
                    let totalVenda = 0;

                    const adicionarItem = () => {
                        rl.question('\n🌿 ID da Planta: ', async (idPlantaStr) => {
                            const plantaId = parseInt(idPlantaStr);
                            
                            const planta = await this.plantaRepository.buscarPorId(plantaId);
                            
                            if (!planta) {
                                console.log('❌ Planta não encontrada!');
                                return perguntarSeContinua();
                            }

                            console.log(`📦 Produto: ${planta.nome} | Estoque Atual: ${planta.quantidade} | Preço: R$ ${planta.preco}`);

                            rl.question(`Quantidade de "${planta.nome}" (Preço: R$ ${planta.preco}): `, (qtdStr) => {
                                const quantidade = parseInt(qtdStr);

                                // Descobre quantos desse item já estão no carrinho.
                                const jaNoCarrinho = itens
                                    .filter(item => item.planta_id === plantaId)
                                    .reduce((total, item) => total + item.quantidade, 0);
                                
                                const totalSolicitado = quantidade + jaNoCarrinho;
                                
                                if (totalSolicitado > planta.quantidade) {
                                    console.log(`⚠️ Estoque insuficiente! Temos apenas ${planta.quantidade}.`);
                                    console.log(`📦 Estoque Real: ${planta.quantidade}`);
                                    console.log(`🛒 Já no seu carrinho: ${jaNoCarrinho}`);
                                    console.log(`❌ Você tentou adicionar +${quantidade}, totalizando ${totalSolicitado}.`);
                                    return perguntarSeContinua();
                                }

                                const subtotal = planta.preco * quantidade;
                                totalVenda += subtotal;
                                
                                itens.push({
                                    planta_id: plantaId,
                                    quantidade: quantidade
                                });

                                console.log(`✅ Adicionado! Subtotal do item: R$ ${subtotal.toFixed(2)}`);
                                perguntarSeContinua();
                            });
                        });
                    };

                    const perguntarSeContinua = () => {
                        rl.question('\nAdicionar mais itens? (S/N): ', async (resposta) => {
                            if (resposta.toUpperCase() === 'S') {
                                adicionarItem();
                            } else {
                                // FINALIZAR VENDA
                                if (itens.length === 0) {
                                    console.log('❌ Venda cancelada (nenhum item).');
                                    resolve();
                                    return;
                                }

                                console.log(`\n💰 Valor Total da Venda: R$ ${totalVenda.toFixed(2)}`);
                                
                                console.log('\n💳 Formas de Pagamento:');
                                console.log('1. PIX');
                                console.log('2. Cartão de Crédito');
                                console.log('3. Cartão de Débito');
                                console.log('4. Dinheiro');
                                
                                rl.question('Escolha a forma de pagamento: ', async (opcaoPag) => {
                                    let metodo = 'Dinheiro'; 
                                    switch(opcaoPag) {
                                        case '1': metodo = 'PIX'; break;
                                        case '2': metodo = 'Crédito'; break;
                                        case '3': metodo = 'Débito'; break;
                                        case '4': metodo = 'Dinheiro'; break;
                                        default: console.log('Opção inválida, assumindo Dinheiro.');
                                    }

                                    try {
                                        await this.vendaRepository.criar({
                                            cliente_id: clienteId,
                                            usuario_id: usuarioId, 
                                            valor_total: totalVenda,
                                            metodo_pagamento: metodo,
                                            itens: itens
                                        });
                                        
                                        await LogRepository.registrar(usuarioId, `Venda de R$ ${totalVenda} (${metodo}) para Cliente ${clienteId}`);
                                        
                                    } catch (error) {
                                        console.log('❌ Erro detalhado:', error);
                                    }
                                    resolve();
                                });
                            }
                        });
                    };

                    adicionarItem();
                });
            }); 
        });
    }

    async listar(): Promise<void> {
        console.log('\n🛒 --- RELATÓRIO DE VENDAS ---');
        const vendas = await this.vendaRepository.listarTodas();
        console.table(vendas);
    }
}