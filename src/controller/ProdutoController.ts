import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos: Array<Produto> = new Array<Produto>();
    codigo: number = 0;

    procurarPorCodigo(codigo: number): void {

        let buscaProduto = this.buscarNoArray(codigo);

        if (buscaProduto != null) {
            buscaProduto.visualizar();
        }else
            console.log(`\nO produto com o código: ${codigo} não foi encontrado!`)

    }

    listarTodos(): void {
        for(let produto of this.listaProdutos) {
            produto.visualizar();
        }
    }

    cadastrar(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log(`\nO produto com o código: ${produto.codigo} foi cadastrado com sucesso!`);
    }

    atualizar(produto: Produto): void {
        let buscaProduto = this.buscarNoArray(produto.codigo);

        if (buscaProduto != null) {
            this.listaProdutos[this.listaProdutos.indexOf(buscaProduto)] = produto;
            console.log(`\nO pruduto com o codigo: ${produto.codigo} foi atualizado com sucesso!`);

        }else
            console.log(`\nO pruduto com o codigo: ${produto.codigo} não foi encontrado`);

    }

    deletar(codigo: number): void {
        let buscaProduto = this.buscarNoArray(codigo);

        if (buscaProduto != null) {

            this.listaProdutos.splice(this.listaProdutos.indexOf(buscaProduto), 1);
            console.log(`\nO pruduto com o codigo: ${codigo} foi excluído com sucesso!`);

        }else
            console.log(`\nO pruduto com o codigo: ${codigo} não foi encontrado`);
    }




 // Gerar codigo do produto
    gerarNumero(): number {
        return ++ this.codigo;

    }
    
    buscarNoArray(numero: number): Produto | null {

        for(let codigo of this.listaProdutos) {
            if(codigo.codigo === numero)
                return codigo;
        }
        return null;

    }






    
}