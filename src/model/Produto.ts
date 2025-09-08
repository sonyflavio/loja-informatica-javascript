export abstract class Produto {

private _codigo: number;
private _nome: string;
private _preco: number;
private _estoque: number;
private _tipo: number;;

constructor(codigo: number, nome: string, preco: number, estoque:number, tipo: number){
    this._codigo = codigo
    this._nome = nome
    this._preco = preco
    this._estoque = estoque
    this._tipo = tipo
}

public get codigo(): number{
    return this._codigo
}

public set codigo(codigo: number) {
    this._codigo = codigo
}

public get nome(): string {
        return this._nome;
    }

public set nome(nome: string) {
        this._nome = nome;
    }

    
public get preco(): number {
        return this._preco;
    }

public set preco(preco: number) {
    if (preco >= 0) {
            this._preco = preco;
    } else {
        throw new Error("O preço não pode ser negativo.");
    }
}

public get estoque(): number {
    return this._estoque;
}

public set estoque(estoque: number) {
    if (estoque >= 0) {
            this._estoque = estoque;
    } else {
        throw new Error("O estoque não pode ser negativo.");
    }
}

public get tipo(): number {
    return this._tipo;
}

public set tipo(tipo: number) {
    this._tipo = tipo;
}

visualizar(): void{
    
    console.log(`
******************************
Dados do Produto:
******************************
Código do produto: ${this._codigo}
Nome: ${this._nome}
Preço R$: ${this._preco.toFixed(2)}
Estoque: ${this._estoque}
`);

        
}

}