import leia = require("readline-sync")
import { Computadores } from "./src/model/Computadores";
import { ProdutoController } from "./src/controller/ProdutoController";




export function main() {

    let opcao, codigo, preco, estoque, tipo: number;
    let nome, processador, memoria, armazenamento: string;
    const tipoProduto = ['Computadores','Outros']
    let continua: boolean = true

    let produtos: ProdutoController = new ProdutoController();

    while(continua){
    console.log(`
**********************************************
*                                            *
*               E-Commerce                   *
*                                            *
**********************************************

1 - Cadastrar Produto
2 - Listar Todos os Produtos
3 - Buscar Produto por Código
4 - Atualizar Dados do Produto
5 - Remover Produto
6 - Sair

**********************************************
`)

console.log("Entre com a opção desejada:");
opcao = leia.questionInt("");

if (opcao === 6) {
    
    continua = false
    sobre();
    process.exit(0);
    
}

switch(opcao) {

    case 1:
        console.log("\nCadastrando produto")

        console.log("Selecione o Tipo de Produto: ")
        tipo = leia.keyInSelect(tipoProduto, "", {cancel: false}) + 1 ;

        if (tipo === 2) {
        console.log("Essa categoria ainda está em desenvolvimento.");

        keyPress();
        break;
    }

        console.log("Digite o nome do Produto: ")
        nome = leia.question("");

        console.log("Digite o preço do Produto R$: ")
        preco = leia.questionInt("");

        console.log("Digite a quantidade do Produto: ")
        estoque = leia.questionInt("");

        switch(tipo) {

            case 1:
                console.log("Digite a marca do processador:")
                processador = leia.question("");

                console.log("Digite a memoria RAM:")
                memoria = leia.question("");

                console.log("Digite o quantidade  armazenamento SSD/HD:")
                armazenamento = leia.question("");


                produtos.cadastrar(new Computadores(produtos.gerarNumero(), nome,
                preco, estoque, tipo, processador, memoria, armazenamento));
                break

            case 2:
                console.log("Essa categoria ainda está em desenvolvimento.");

                keyPress();
                break

        }
        keyPress();
        break

    case 2:
        console.log("\nListando produto")
        produtos.listarTodos();
        
        keyPress();
        break
        
    case 3:
        console.log("\nConsultando Produto\n")

        console.log("Digite o código do Produto: ");
        codigo = leia.questionInt("");
        produtos.procurarPorCodigo(codigo);


        keyPress()
        break
        
    case 4:
        console.log("\nAtualizando dados do produto\n")

        console.log("Digite o código do Produto que deseja atualizar: ");
        codigo = leia.questionInt("");

        let produto = produtos.buscarNoArray(codigo);

     if (produto != null) {

            console.log("Digite o nome do Produto");
            nome = leia.question("");


            console.log("Digite o preço do Produto");
            preco = leia.questionInt("");

            console.log("Digite a quantidade do Produto");
            estoque = leia.questionInt("");

            tipo = produto.tipo;

            switch(tipo) {

            case 1:
                console.log("Digite a marca do processador:")
                processador = leia.question("");

                console.log("Digite a memoria RAM:")
                memoria = leia.question("");

                console.log("Digite o quantidade  armazenamento SSD/HD:")
                armazenamento = leia.question("");


                produtos.cadastrar(new Computadores(produtos.gerarNumero(), nome,
                preco, estoque, tipo, processador, memoria, armazenamento));
                break

            case 2:
                console.log("Essa categoria ainda está em desenvolvimento.");
                break
            
        }

        keyPress();
        break
    }
        
    case 5:


    keyPress();    
    break;
        
    default:
        console.log("\nOpção Inválida!")
        break;
}

}

}





function keyPress() {
  console.log("\nPressione ENTER para continuar...");
  leia.question(""); // espera o usuário apertar ENTER
}

export function sobre(): void{

console.log(`
*****************************************************
Projeto Desenvolvido por:
Flávio Serra - sonyflavio@gmail.com
https://github.com/sonyflavio

*****************************************************
`); }

main();