import { abrirConexao } from '../database';
import { Venda } from '../models/Venda';

export class VendaRepository {

    async criar(venda: Venda): Promise<void> {
        const db = await abrirConexao();

        try {
            await db.run('BEGIN TRANSACTION');

            // 1. Inserir a Venda (cabeçalho).
            const resultadoVenda = await db.run(
                'INSERT INTO vendas (valor_total, metodo_pagamento, cliente_id, usuario_id) VALUES (?, ?, ?, ?)',
                [venda.valor_total, venda.metodo_pagamento, venda.cliente_id, venda.usuario_id]
            );
            const idVendaCriado = resultadoVenda.lastID;

            // 2. Inserir Itens. E dar baixa no estoque.
            for (const item of venda.itens) {
                // Busca o preço atual da planta para congelar na venda
                const planta = await db.get('SELECT preco FROM plantas WHERE id = ?', [item.planta_id]);

                // Gravar o item na nota fiscal.
                await db.run(
                    'INSERT INTO itens_venda (venda_id, planta_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)',
                    [idVendaCriado, item.planta_id, item.quantidade, planta.preco]
                );

                // Baixa no estoque.
                await db.run(
                    'UPDATE plantas SET quantidade = quantidade - ? WHERE id = ?',
                    [item.quantidade, item.planta_id]
                );
            }

            await db.run('COMMIT');
            console.log('✅ Venda registrada com sucesso!');

        } catch (error) {
            await db.run('ROLLBACK');
            console.error('❌ Erro na venda. Desfazendo....');
            throw error;
        }
    }

    async listarTodas(): Promise<any[]> {
        const db = await abrirConexao();
        return db.all(`
            SELECT 
                v.id as venda_id, 
                v.data, 
                v.valor_total, 
                v.metodo_pagamento,
                c.id as id_cliente,
                c.nome as nome_cliente,
                u.id as id_vendedor,
                u.nome as nome_vendedor,
                GROUP_CONCAT(p.nome || ' (' || iv.quantidade || 'x)', ', ') as itens_comprados
            FROM vendas v
            JOIN clientes c ON v.cliente_id = c.id
            JOIN usuarios u ON v.usuario_id = u.id
            JOIN itens_venda iv ON iv.venda_id = v.id
            JOIN plantas p ON iv.planta_id = p.id
            GROUP BY v.id
        `);
    }
}