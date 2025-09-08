import { Produto } from "./Produto";

export class Computadores extends Produto {

    private _processador: string;
    private _memoria: string;
    private _armazenamento: string;

    constructor(codigo: number, nome: string, preco: number, estoque: number, tipo: number, processador: string, memoria: string, armazenamento: string) {
        
        super(codigo, nome, preco, estoque, tipo );
        this._processador = processador
        this._memoria = memoria
        this._armazenamento = armazenamento
    }

public get processador(): string {
    return this._processador;
}

public set processador(processador: string) {
    this._processador = processador;
}


public get memoria(): string {
    return this._memoria;
}

public set memoria(memoria: string) {
    this._memoria = memoria;
}


public get armazenamento(): string {
    return this._armazenamento;
}

public set armazenamento(armazenamento: string) {
    this._armazenamento = armazenamento;
} 

visualizar(): void {
    super.visualizar();
    console.log(`
Proocessador: ${this._processador}
Memoria: ${this._memoria}
Armazenamento: ${this._armazenamento} 
`);

}

}