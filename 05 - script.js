/*



Eventos são ações ou ocorrências que acontecem no sistema, as quais o sistema pode detectar e responder. No contexto do DOM, eventos são interações do usuário ou mudanças no estado do documento que podem ser capturadas e manipuladas usando JavaScript.

Exemplos comuns de eventos incluem: 

- click: ocorre quando um elemento é clicado.
- mouseover: ocorre quando o mouse é movido sobre um elemento.
- keydown: ocorre quando uma tecla é pressionada.
- load: ocorre quando a página ou um recurso é completamente carregado.

*/

function cliqueiNoBotao(){
 
 const input = document.getElementById("myinput").value;
 
 document.getElementById("resposta-input").innerText = input;
 }
 function digiteiNoInput() {

    console.log("Digitei no input"); 
}
/*
function cliqueiNoBotao() {
    console.log(input.value);
}
function digiteiNoInput() {

    console.log("Digitei no input"); 


} 
 
 function cliqueiNoBotao() {
    alert("Você clicou no botão!");
} 

 function digiteiNoInput() {
    console.log("Você digitou algo no input!");
}

function digiteiNoInput() {
    console.log(input.value); 
} */