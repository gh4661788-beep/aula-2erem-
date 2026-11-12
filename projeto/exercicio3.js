const produto =[
    {nome:"teclado",preco:120},
    {nome:"mouse",preco:90},
    {nome:"monitor",preco:900},
    {nome:"headset",preco:250},
    {nome:"webcam",preco:300}
];
function filtrarproduto(prduto,precoMaximo){
    return produto.filter(prduto=>prduto.preco<=precoMaximo)
}
let limite =Number(prompt("digite o preço maximo:"))
let resultado =filtrarproduto(prduto,limite);
console.log("produto encontrado");
resultado.forEach(element => {
    console.log(prduto.nome,"R$".prduto.preco);
});