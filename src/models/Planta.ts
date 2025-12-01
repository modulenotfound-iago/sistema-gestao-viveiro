// Modelo de Planta.
export interface Planta {
    id?: number;
    nome: string;
    especie: string;
    preco: number;
    quantidade: number;
    cuidados: string; // Ex: "Sol", "Sombra", "Meio-sombra".
}