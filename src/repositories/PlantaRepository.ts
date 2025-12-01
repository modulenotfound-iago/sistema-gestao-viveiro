import { abrirConexao } from "../database";
import { Planta } from "../models/Planta";

export class PlantaRepository {

    // 1. CRIAR (Adicionar nova planta ao estoque).
    async criar(planta: Planta): Promise<Planta> {
        const db = await abrirConexao();

        const resultado = await db.run(
            'INSERT INTO plantas (nome, especie, preco, quantidade, cuidados) VALUES (?, ?, ?, ?, ?)',
            [planta.nome, planta.especie, planta.preco, planta.quantidade, planta.cuidados]
        );
        
        planta.id = resultado.lastID;
        return planta; 
    }

    // 2. Listar todas (Para ver o estoque).
    async listarTodas(): Promise<Planta[]> {
        const db = await abrirConexao();
        return db.all<Planta[]>('SELECT * FROM plantas');
    } 

    // 3. Buscar por id (Para editar ou vender um específica)
    async buscarPorId(id: number): Promise<Planta | undefined> {
        const db = await abrirConexao();
        return db.get<Planta>('SELECT * FROM plantas WHERE id = ?', [id]);
    }
    
    // 4. Atualizar (Alterar preço ou corrigir nome)
    async atualizar(id: number, planta: Partial<Planta>): Promise<void> {
        const db = await abrirConexao();
        // Aqui usei uma lógica dinânica: só atuiza o que foi enviado
        await db.run(
            'UPDATE plantas SET nome = ?, especie = ?, preco = ?, quantidade = ?, cuidados = ? WHERE id = ?',
             [planta.nome, planta.especie, planta.preco, planta.quantidade, planta.cuidados, id]
        ); 
    }

    // 5. EXCLUIR (Remover do catálogo)
    async excluir(id: number): Promise<void> {
        const db = await abrirConexao();
        await db.run('DELETE FROM plantas WHERE id = ?', [id]);
    }
}