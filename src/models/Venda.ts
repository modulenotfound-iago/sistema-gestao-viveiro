// Modelo ItemVenda e Venda.
export interface ItemVenda {
    id?: number;
    venda_id?: number;
    planta_id: number;
    quantidade: number;
    preco_unitario?: number;
}

export interface Venda {
    id?: number;
    data?: string;
    valor_total: number;
    metodo_pagamento: string;
    cliente_id: number;
    usuario_id: number;
    itens: ItemVenda[];
}