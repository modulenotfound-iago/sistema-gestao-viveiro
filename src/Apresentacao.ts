/*

 * ==================================================
 * 🌿 SISTEMA DE GESTÃO DE VIVEIRO 🌿
 * ==================================================
 * Autor: Iago Soares de Sousa
 * Disciplina: Linguagem de Programação
 * Tecnologia: TypeScript + SQLite

Sistema de gerenciamento de estoque e vendas para viveiros de plantas, desenvolvido em **TypeScript** com banco de dados **SQLite**.

## 🚀 Funcionalidades Principais

### 👥 Gestão de Pessoas
- **Usuários:** Cadastro de funcionários com criptografia de senha (bcrypt) e exclusão lógica (Soft Delete).
- **Clientes:** Cadastro completo com busca rápida por telefone no momento da venda.

### 📦 Controle de Estoque
- **Plantas:** Cadastro de espécies, preços e cuidados.
- **Reposição:** Funcionalidade inteligente para somar novos lotes ao estoque existente.
- **Tratamento de Dados:** Visualização formatada. 

### 💰 Vendas e Caixa
- **Carrinho de Compras:** Adição de múltiplos itens em uma única venda.
- **Baixa Automática:** O estoque é atualizado automaticamente ao finalizar a venda.
- **Pagamentos:** Suporte a PIX, Crédito, Débito e Dinheiro.
- **Segurança:** Validação de estoque antes de confirmar a venda.

### 🛡️ Auditoria e Logs
- **Logs de Sistema:** Registro automático de todas as operações críticas (quem fez, o que fez e quando).
- **Relatórios:** Histórico detalhado de vendas com nomes de clientes + id e vendedores + id.

*/

// Esta função existe apenas para o arquivo ser um módulo TS válido e não dar erro.
export function lerManual() {
    console.log("Abra este arquivo no VS Code para ler as instruções!");
}