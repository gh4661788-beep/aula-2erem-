const nomelanchonete= lanchetech
let catalogoprodutos=[]
let continuarcadastro = true;
do{
    let nome=prompt("nome do produto")
    let preco=Number(prompt("qual o preço?"))
    let estoque=Number(prompt("qual o estoque"));

    let produto={
        id: catalogoprodutos.length+1,
        nome: nome,
        preco: preco,
        estoque: estoque,
    };
    catalogoprodutos.push(produto);
    let resposta=prompt("quer continuar cadastrando (s/n)")
continuarcadastro=resposta.toLocaleLowerCase()=== "s";
}while(continuarcadastro)
    console.log(catalogoprodutos);

    function montartextocardapio(){
        let textocardapio= `===cardapio${nomelanchonete.touppercase()}===\n\n`
    }


