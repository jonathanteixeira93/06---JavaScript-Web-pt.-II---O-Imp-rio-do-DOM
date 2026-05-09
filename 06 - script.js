/*

AddEventListener -> É um método que permite adicionar um ouvinte de eventos a um elemento HTML. Ele é usado para executar uma função específica quando um evento ocorre, como um clique, uma mudança de valor, ou o carregamento da página.

Sintaxe:
element.addEventListener(event, function, useCapture);
exemplo:
const button = document.querySelector('button');    



*/

const input = document.querySelector("#main-input");
const select = document.querySelector("select");
const button = document.querySelector(".main-button");

/*select.addEventListener("change", function () {
  console.log("troquei de valor");
});


function troqueiValor(event){
    console.log(event);
}

select.addEventListener("change", troqueiValor);
*/

function troqueiValor(event){
    console.log(event);
}

button.addEventListener("click", troqueiValor);
