import { LogRepository } from "../repositories/LogRepository";

export class LogController {
    private repository: LogRepository;

    constructor() {
        this.repository = new LogRepository();
    }

    async listar(): Promise<void> {
        console.log('\n📜 --- LOGS DE AUDITORIA DO SISTEMA ---');
        
        try {
            const logs = await this.repository.listarTodos();

            if (logs.length === 0) {
                console.log('📭 Nenhum registro encontrado.');
            } else {
                console.table(logs);
            }
        } catch (error) {
            console.log('❌ Erro ao ler logs.');
        }
    }
}