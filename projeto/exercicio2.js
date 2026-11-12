//cadastro de produtos
function criarproduto(nome,preco,categoria){
    return{
        nome:nome,
        preco:preco,
        categoria:categoria,
    };
}
function aplicardesconto(produto,percentual){
    return{
        ...produto,
        preco:produto.preco*(1-percentual/100)
    };
}
let nome= prompt("produto:");
let preco= Number(prompt("preço:"));
let categoria=prompt("categoria:");

let prduto =criarproduto(nome,preco,categoria)

let percentual=Number(prompt("desconto(%):"));
let prdutodesconto= aplicardesconto(prduto,percentual);

console.log("produto original",prduto);
console.log("prduto com desconto" ,prdutodesconto);