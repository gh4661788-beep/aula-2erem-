
//sistem DE NOtas da turma
export const alunos = [
    { nome: "hugo", nota: 8 },
    { nome: "guto", nota: 4 },
    { nome: "jugo", nota: 10 },
];

 function listaraprovados(alunos){
    return alunos.filter(alunos.nota)
 }
 function obternomes(alunos){
    return alunos.map(alunos.nome)
 }
 function calcularmediadaturma(alunos){
    let soma=alunos.reduce((total,alunos)=>total+alunos.nota,0)
    return soma/alunos.length
 }
 let aprovados=listaraprovados(alunos)
 console.log("alunos aprovados",obternomes(aprovados))
 console.log("media da turma",calcularmedia(alunos))
 //sistema de pedido
 const pedidos =[
    {id:"1",cliente:"ana",valor:"23"},
    {id:"2",cliente:"joa",valor:"24"},
    {id:"3",cliente:"gui",valor:"34"},
 ]
 function buscarpedidosporcliente(pedido,cliente){
    return pedido.reduce((total,pedido)=>total+pedido.valor,0)

 }
 function calculartotaldepedidos(pedido) {
    return pedidos.reduce((total,pedido))
 }
 let cliente=prompt("digite o nome do cliente")
 let resultado2=buscarpedidosporcliente(pedidos,cliente)
 if(resultado2.length>0){
    console.log("pedido",pedido.id,"R$",pedido.valor)
 }
 console.log("total:R$"calcular)