import { inicializarBanco, abrirConexao } from './database';
import { UsuarioRepository } from './repositories/UsuarioRepository';
import { ClienteRepository } from './repositories/ClienteRepository';
import { PlantaRepository } from './repositories/PlantaRepository';
import { VendaRepository } from './repositories/VendaRepository';
import { LogRepository } from './repositories/LogRepository';
import bcrypt from 'bcrypt';

async function popularBanco() {
    console.log('\n🌱 --- INICIANDO O SUPER SEED (POPULANDO BANCO) --- 🌱');

    // 1. Garante que as tabelas existem
    await inicializarBanco();
    const db = await abrirConexao();

    const usuarioRepo = new UsuarioRepository();
    const clienteRepo = new ClienteRepository();
    const plantaRepo = new PlantaRepository();
    const vendaRepo = new VendaRepository();

    // --- 1. CADASTRANDO 5 USUÁRIOS ---
    console.log('\n👥 1. Cadastrando Equipe...');
    const senhaPadrao = await bcrypt.hash('123', 10);
    
    const u1 = await usuarioRepo.criar({ 
        nome: 'Iago Admin', 
        email: 'admin@viveiro.com', 
        senha: senhaPadrao 
    });
    const u2 = await usuarioRepo.criar({ 
        nome: 'Maria Gerente', 
        email: 'maria@viveiro.com', 
        senha: senhaPadrao 
    });
    const u3 = await usuarioRepo.criar({ 
        nome: 'Carlos Vendedor', 
        email: 'carlos@viveiro.com', 
        senha: senhaPadrao 
    });
    const u4 = await usuarioRepo.criar({ 
        nome: 'Ana Estagiária', 
        email: 'ana@viveiro.com', 
        senha: senhaPadrao 
    });
    const u5 = await usuarioRepo.criar({ 
        nome: 'Roberto Logística', 
        email: 'beto@viveiro.com', 
        senha: senhaPadrao 
    });
    console.log('✅ 5 Usuários criados.');

    // --- 2. CADASTRANDO 5 CLIENTES ---
    console.log('\n🤝 2. Cadastrando Clientes...');
    const c1 = await clienteRepo.criar({ 
        nome: 'Dona Florinda', 
        email: 'florinda@vila.com', 
        telefone: '1199999-1111' 
    });
    const c2 = await clienteRepo.criar({ 
        nome: 'Sr. Miyagi', 
        email: 'miyagi@dojo.com', 
        telefone: '1199999-2222' 
    });
    const c3 = await clienteRepo.criar({ 
        nome: 'Pamela Isley', 
        email: 'hera@venenosa.com', 
        telefone: '1199999-3333' 
    });
    const c4 = await clienteRepo.criar({ 
        nome: 'Groot', 
        email: 'iam@groot.com', 
        telefone: '1199999-4444' 
    });
    const c5 = await clienteRepo.criar({ 
        nome: 'Samwise Gamgee', 
        email: 'sam@shire.com', 
        telefone: '1199999-5555' 
    });
    console.log('✅ 5 Clientes criados.');

    // --- 3. CADASTRANDO 5 PLANTAS ---
    console.log('\n🌿 3. Enchendo o Estoque...');
    const p1 = await plantaRepo.criar({ 
        nome: 'Orquídea Rara', 
        especie: 'Phalaenopsis', 
        preco: 120.00, 
        quantidade: 10, 
        cuidados: 'Sombra total' 
    });
    const p2 = await plantaRepo.criar({ 
        nome: 'Cacto Mini', 
        especie: 'Opuntia', 
        preco: 15.00, 
        quantidade: 100, 
        cuidados: 'Sol pleno' 
    });
    const p3 = await plantaRepo.criar({ 
        nome: 'Samambaia', 
        especie: 'Nephrolepis', 
        preco: 45.00, 
        quantidade: 30, 
        cuidados: 'Meia-sombra e umidade' 
    });
    const p4 = await plantaRepo.criar({ 
        nome: 'Bonsai Ficus', 
        especie: 'Ficus retusa', 
        preco: 250.00, 
        quantidade: 5, 
        cuidados: 'Sol da manhã' 
    });
    const p5 = await plantaRepo.criar({ 
        nome: 'Espada de São Jorge', 
        especie: 'Sansevieria', 
        preco: 25.00, 
        quantidade: 50, 
        cuidados: 'Resistente' 
    });
    console.log('✅ 5 Plantas cadastradas.');

    // --- 4. SIMULANDO VENDAS ---
    console.log('\n💰 4. Simulando Vendas...');
    
    try {
        // Venda 1: Sr. Miyagi compra Bonsai (PIX)
        await vendaRepo.criar({
            cliente_id: c2.id!, 
            usuario_id: u2.id!, 
            valor_total: 250.00, 
            metodo_pagamento: 'PIX',
            itens: [{ planta_id: p4.id!, quantidade: 1 }]
        });

        // Venda 2: Groot compra 10 Cactos (Dinheiro)
        await vendaRepo.criar({
            cliente_id: c4.id!, 
            usuario_id: u3.id!, 
            valor_total: 150.00, 
            metodo_pagamento: 'Dinheiro',
            itens: [{ planta_id: p2.id!, quantidade: 10 }]
        });

        // Venda 3: Dona Florinda compra Orquídea e Samambaia (Crédito)
        await vendaRepo.criar({
            cliente_id: c1.id!, 
            usuario_id: u1.id!, 
            valor_total: 165.00, 
            metodo_pagamento: 'Crédito',
            itens: [{ planta_id: p1.id!, quantidade: 1 }, { planta_id: p3.id!, quantidade: 1 }]
        });

        console.log('✅ 3 Vendas realizadas com sucesso!');
        await LogRepository.registrar(1, 'Seed executado: Banco populado automaticamente.');

    } catch (error) {
        console.error('❌ Erro ao simular vendas:', error);
    }

    console.log('\n--- 🏁 RELATÓRIO FINAL DO SISTEMA ---');
    console.log('📦 VENDAS REGISTRADAS:');
    const vendas = await vendaRepo.listarTodas();
    console.table(vendas);

    console.log('📜 LOGS DO SISTEMA:');
    const logger = new LogRepository();
    const logs = await logger.listarTodos();
    console.table(logs);

    console.log('\n✨ TUDO PRONTO! Pode rodar o sistema agora. ✨');
    await db.close();
}

// Executa e captura erros fatais
popularBanco().catch((erro) => {
    console.error('\n🔥 DEU RUIM NO SEED! Ocorreu um erro:');
    console.error(erro);
});