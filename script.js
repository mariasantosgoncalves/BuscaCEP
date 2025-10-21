//-------------------------------------------------------
//1. variaveis globais 
//-------------------------------------------------------

//procura pelo campo de "CEP" no documento HTML
const txt_cep = document.querySelector("#cep");

const txt_rua = document.querySelector("#rua");
const txt_num = document.querySelector("#numero")
const txt_cidade = document.querySelector("#cidade");
const txt_bairro= document.querySelector("#bairro");

//procura pelo campo de "CEP" no documento HTML 
const loadingOverlay = document.querySelector("#loadingOverlay");

//-------------------------------------------------------
//2.funçao de logica 
//-------------------------------------------------------

function consultaCEP(){
    // le o CEP digitado no campo campo "CEP" da pagina 
    //pra a variavel 'cep'
    let cep = txt_cep.value;
    
    //verifique se o CEP digitado corresponde ao padrao '00000-000';
    //ou seja,se um CEP valido
    if(cep.match(/^\d{5}-\d{3}$/)) {
        
        //uma API permite que agente obtenha informaçoes 
        //sem sair da pagina atual 
        //nosso objetivo e obter as informaçoes do CEP digitado
        // a URL da API de CEP possui o seguinte  formato:
        //https://viacep.com.br/ws/12345123/json/
        //onde "12345123" e o CEP (sem traço,apenas numeros).
        
        //remove "-" (traço) da variavel 'cep'.
        cep = cep.replace("-", "");
        
        //exibe o spinner de 'carregando'
        loadingOverlay.classList.add('d-flex');
        loadingOverlay.classList.remove('d-none');
        
        fetch('https://viacep.com.br/ws'+cep+'/joson/')
        .then(function(jsonResponse) {
            //exibe a resposta da API na console do navegador web.
            console.log(jsonResponse);
            
            return response.json(); 
        })
        .then(function(jsonResponse) {
            // a API  da viaCEP retorna a chave 'erro' quando o CEP
            //digitado e valido.
            if (jsonResponse.erro) {
                console.log("CEP invalido!");
                // exibe a mensagem de "CEP invalido!" abaixo do campo CEP.
                txt_cep.classList.add("is-invalid");
            } else {
                //remove a mensagem  de "CEP invalido!" abaixo do campo de CEP (se existir)
                txt_cep.classList.remove("is-invalid");
                //prenche os campos de textos com as informaçoes retornadas pela API.
                txt_rua.value = jsonResponse.logradouro;
                txt_rua.value = jsonResponse.localidade;
                txt_rua.value = jsonResponse.bairro;
            }
        });
        
    }
}

//-------------------------------------------------------
//3. escutadores de evento e inicio 
//-------------------------------------------------------

//executa funcao ao digitar qualquer tecla no campo "CEP"
txt_cep.addEventListener("keyup", consultaCEP);

//adiciona mascara ao campo "CEP"
jQuery(function($){
    $("#cep").mask("99999-999");
});