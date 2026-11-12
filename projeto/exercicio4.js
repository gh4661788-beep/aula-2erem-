//busca de usuario
const usuarios=[
    {id:1,nome:"bia",email:"guguxescada@gmail"},
    {id:2,nome:"domingues",email:"ui67furo@gmail"},
    {id:3,nome:"loreno",email:"tutungahur@gmail"},
]

function buscarusuario(usuario,email){
    return usuario.find(usuario=>usuario.email===email)||null;
}
let email=prompt("digite o e-mail:")
let usuario=buscarusuario(usuarios,email);

if(usuario !==null){
    console.log("usuario encontrado:",usuario.nome)
}else{
    console.log("usuario não encontrado");
}