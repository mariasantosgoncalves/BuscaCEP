//-------------------------------------------------------
//1. variaveis globais 
//-------------------------------------------------------

const txt_cep = document.querySelector("#cep")

//-------------------------------------------------------
//2.funçao de logica 
//-------------------------------------------------------

function consultaCEP(){
    alert("ola mundo!");
}

//-------------------------------------------------------
//3. escutadores de evento e inicio 
//-------------------------------------------------------
//executa funcao ao digitar qualquer tecla no campo "CEP"
txt_cep.addEventListener("keyup", consultaCEP);

//adiciona mascara ao campo "CEP"
jquery(function($){
$("#cep").mask("99999-999");
});