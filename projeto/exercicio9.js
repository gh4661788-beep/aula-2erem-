const pedidos=[
    {id:1,cliente:"gu",valor:20},
    {id:2,cliente:"gus",valor:19},
    {id:3,cliente:"gut",valor:26},
]
function buscarProdutoPorcliente(pedido,cliente){
    return pedidos.filter(pedidos=>
        pedidos.cliente.tolowercase()===cliente.tolowercase()
    )
}
function calculartotalpedido(pedido){
    return pedidos.reduce((total,pedidos)=>total+pedido.valor,0)
}
let cliente=prompt("cliente?")
let resultado=buscarProdutoPorcliente(pedidos.cliente)
if(resultado.length>0){
    resultado.forEach (pedidos=>{
        console.log("pedidos",pedidos.id,"R$",pedidos.valor)
    })
    console.log("total:R$",calculartotalpedido(resultado))
}else{
console.log("zero pedidos")
}