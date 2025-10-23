//-------------------------------------------------------
//1. variaveis globais 
//-------------------------------------------------------

//procura pelo campo de "CEP" no documento HTML
const txt_cep = document.querySelector("#cep");

const txt_rua = document.querySelector("#rua");
const txt_num = document.querySelector("#numero")
const txt_cidade = document.querySelector("#cidade");
const txt_bairro= document.querySelector("#bairro");
const txt_complemento = document.querySelector("#complemento");
const txt_estado = document.querySelector("#estado");

//procura pelo elemento que contem a mensagem de erro de validaçao do CEP.
const err_cep = document.querySelector("#cep-erro");

//procura pelo elemento de spinner no documento HTML
const loadingOverlay = document.querySelector("#loadingOverlay");

//-------------------------------------------------------
//2.funçao de logica 
//-------------------------------------------------------

function consultaCEP(){
    limpaCampos();
    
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
        
        fetch('https://viacep.com.br/ws/'+cep+'/json/')
        .then(function(response) {
            // oculta o spinner
            loadingOverlay.classList.add('d-none');
            loadingOverlay.classList.remove('d-flex');
            
            return response.json(); 
        })
        .then(function(jsonResponse) {
            //exibe a resposta da API na console do navegador web.
            console.log(jsonResponse);
            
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
                if(jsonResponse.logradouro !==""){
                    txt_rua.value= jsonResponse.logradouro;
                    txt_rua.disabled = true;
                }
                if(jsonResponse.logradouro !==""){
                    txt_cidade.value = jsonResponse.localidade;
                    txt_cidade.disabled = true;
                }
                if(jsonResponse.bairro !==""){
                    txt_bairro.value = jsonResponse.bairro;
                    txt_bairro.disabled = true;
                }
                if(jsonResponse.uf !==""){
                    txt_estado.value = jsonResponse.uf;
                    txt_estado.disabled = true;
                }
                
                
            }
        })
        .catch(error =>  {
            //aculta o spinner de 'carregando' ao receber a resposta  da API.
            loadingOverlay.classList.add('d-none');
            loadingOverlay.classList.add('d-flex');
            
            //exibe a mensagem de erro abaixo do campo do CEP.
            err_cep.innerHTML = "falha na consulta ao CEP.\
            <a href='#' onclick='consultaCEP()'> tentar novamente?</a>";
            txt_cep.classList.add("is-invalid");
            
        });
    }
}

function limpaCampos() {
    /* */
    /*limpa os valores atuais dos campos */
    txt_rua.value = "";
    txt_num.value = "";
    txt_cidade.value = "";
    txt_bairro.value = "";
    txt_complemento.value = "";
    txt_estado.value = "";
    
    /*reabilita os campos que por ventura possam ter sido desabilitado */
    txt_rua.disabled = false;
    txt_cidade.disabled = false;
    txt_bairro.disabled = false;
    txt_estado.disabled = false;
}

//-------------------------------------------------------
//3. escutadores de evento e inicio 
//-------------------------------------------------------

//executa funcao ao digitar qualquer tecla no campo "CEP"
txt_cep.addEventListener("keyup", consultaCEP);

//adiciona mascara ao campo "CEP"
jQuery(function($){
    $("#cep").mask("99999-999");
    //formata o campo de "numero" para aceitar somente numeros.
    $('#numero').mask('0#', {
        translation: {
            '0': {pattern: /[0-9]/, recursive: true}
        }
    });
});