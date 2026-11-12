//sistema de carrinho
const carrinho=[
    {produto:"batata palha",quantidade:3,preco:5},
    {produto:"farofa",quantidade:1,preco:7},
    {produto:"arroz",quantidade:2,preco:9},
]
function calculartotal(carrinho){
    return carrinho.reduce(total,item)=>{
        return total+(item,preco*item,quantidade);
    };

}
function calculartotalcomdesconto(carrinho,desconto){
    let total=calculartotal(carrinho);
    return total*(1-desconto/100)
}
let desconto=Number(prompt("desconto(%)")); 
let total=calculartotal(carrinho)
let totalfinal=calculartotalcomdesconto(carrinho,desconto)

console.log("total:R$",total);
console.log("desconto:",desconto + "%");
console.log("totalfinal;R$",totalfinal);