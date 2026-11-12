9//sistema de funcionarios
const funcionarios=[
    {},
    {},
    {},
]
function aplicarreajuste(funcionarios,percentual){
    return funcionarios.map (funcionarios => {(
...funcionarios,
salario = funcionarios.salario*(1+percentual/100)
    )});
}
let percentual=Number(prompt("reajuste"))
let resultado=aplicarreajuste(funcionarios.percentual);
resultado.forEach(funcionarios => {
    console.log(funcionarios.nome,"R$",funcionarios.salario,funcionarios,cargo);
});
