import * as readline from 'readline';
import { inicializarBanco } from './database';
import { UsuarioController } from './controllers/UsuarioController';
import { ClienteController } from './controllers/ClienteController';
import { PlantaController } from './controllers/PlantaController';
import { LogController } from './controllers/LogController';
import { VendaController } from './controllers/VendaController';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const usuarioController = new UsuarioController();
const plantaController = new PlantaController();
const clienteController = new ClienteController();
const logController = new LogController();
const vendaController = new VendaController();

async function menuPrincipal() {
    console.log('\n=====================================');
    console.log('🌱 SISTEMA DE GESTÃO DE VIVEIRO 🌱');
    console.log('=====================================');
    console.log('1. 👤 Cadastrar Usuario');
    console.log('2. 🌿 Cadastrar Planta');
    console.log('3. 📋 Listar Estoque');
    console.log('4. 👥 Listar Usuários');
    console.log('5. 🤝 Cadastrar Cliente');
    console.log('6. 📋 Listar Clientes');
    console.log('7. 📜 Ver Logs do Sistema');
    console.log('--------------------------------');
    console.log('8. 🛒 REALIZAR VENDA (Carrinho)');
    console.log('9. 📊 Relatório de Vendas');
    console.log('10.🔄 Atualizar Estoque/Preço');
    console.log('11.🗑️ Excluir Planta');
    console.log('12.🚫 Excluir Usuário');
    console.log('0. 🚪 Sair');
    console.log('=======================================')
    
    rl.question('Escolha uma opção: ', async (opcao) => {
        switch (opcao) {
            case '1':
                await usuarioController.cadastrar(rl);
                menuPrincipal(); // Volta pro menu.
                break;
            case '2':
                await plantaController.cadastrar(rl);
                menuPrincipal(); // Voltara pro menu depois de terminar.
                break;
            case '3':
                await plantaController.listar();
                menuPrincipal(); // Retorna para o menu.
                break;
            case '4': 
                await usuarioController.listar();
                menuPrincipal();
                break;
            case '5':
                await clienteController.cadastrar(rl);
                menuPrincipal();
                break;
            case '6':
                await clienteController.listar();
                menuPrincipal();
                break;
            case '7':
                await logController.listar();
                menuPrincipal();
                break;
            case '8':
                await vendaController.realizarVenda(rl);
                menuPrincipal();
                break;
            case '9':
                await vendaController.listar();
                menuPrincipal();
                break;
            case '10':
                await plantaController.editar(rl);
                menuPrincipal();
                break;
            case '11':
                await plantaController.excluir(rl);
                menuPrincipal();
                break;
            case '12':
                await usuarioController.excluir(rl);
                menuPrincipal();
                break;
            case '0':
                console.log('👋 Saindo... Até logo!');
                rl.close();
                process.exit(0);
                break;
            default:
                console.log('❌ Opção Inválida!');
                menuPrincipal();
                break; 
        }
    });
}

async function iniciar() {
    console.log('⚙️ Carregando sistema.....');
    await inicializarBanco();
    console.clear();
    menuPrincipal();
}

iniciar();