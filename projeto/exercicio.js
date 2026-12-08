 const { alunos } = require("./exercicio8");

let notas =[]
for (let i =0;i<4,i++;){
let notasbimestre=prompt("digite as suas notas: ")
notas.push(notasbimestre)}
function calcularmedia(notas){ 
    let soma=0;

    for(let i=0;i<notas.length;i++){
        soma+=notas[i];
    }
return soma/notas.length;
    }
    function Verificarsituacao(media){
        if(media>=7){
            return "aprovado"
        }else if (media>=5){
            return "recuperação"
        }else{
            return "reprovado"
        }
    }
    let media=calcularmedia(notas);
    let situacao=Verificarsituacao(media);
    console.log("notas",notas)
    console.log("media",media)
    console.log("situação",situacao)

