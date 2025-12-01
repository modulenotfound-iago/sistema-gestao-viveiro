import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

// Função para abrir a conexão como banco.
export const abrirConexao = async () => {
    return open({
        filename: './viveiro.db', // O arquivo será criado na apsta principal
        driver: sqlite3.Database
    });
};

export const inicializarBanco = async () => {
    const db =  await abrirConexao();
    console.log('🏗️ Verificando estrutura do Banco de Dados....');

    // 1. Tabela Usuários
    await db.exec(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            senha TEXT NOT NULL,
            ativo INTEGER DEFAULT 1,
            data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

    // 2. Tabela de Logs
    await db.exec(`
        CREATE TABLE IF NOT EXISTS logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            usuario_id INTEGER,
            acao TEXT NOT NULL,
            data_hora DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
            )
        `);
    
    // 3. Tabela Plantas
    await db.exec(`
        CREATE TABLE IF NOT EXISTS plantas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            especie TEXT,
            preco REAL NOT NULL,
            quantidade INTEGER NOT NULL,
            cuidados TEXT
            )
        `);
    
    // 4. Tabela de Clientes
    await db.exec(`
        CREATE TABLE IF NOT EXISTS clientes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT,
            telefone TEXT
            )
        `);
    
    // 5. Tabela Vendas  
    await db.exec(`
        CREATE TABLE IF NOT EXISTS vendas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            data DATETIME DEFAULT CURRENT_TIMESTAMP,
            valor_total REAL NOT NULL,
            metodo_pagamento TEXT NOT NULL,
            cliente_id INTEGER NOT NULL,
            usuario_id INTEGER NOT NULL,
            FOREIGN KEY(cliente_id) REFERENCES clientes(id),
            FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
            )
        `);
    
    // 6. Tabela Itens da Venda
    await db.exec(`
        CREATE TABLE IF NOT EXISTS itens_venda (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            venda_id INTEGER NOT NULL,
            planta_id INTEGER NOT NULL,
            quantidade INTEGER NOT NULL,
            preco_unitario REAL NOT NULL,
            FOREIGN KEY(venda_id) REFERENCES vendas(id),
            FOREIGN KEY(planta_id) REFERENCES plantas(id)
            )
        `);
    
    console.log('Tabelas criadas com sucesso!');
    await db.close();
};