/*

alterando Css no javascript -> é possível alterar o css de um elemento utilizando a propriedade style do elemento, por exemplo:

element.style.color = "red";




*/
const textprincipal = document.querySelector("button");

textprincipal.style.backgroundColor = "red";

const text = document.querySelector("h1");
text.style.fontSize = "60px"; // altera a cor do botão para vermelho

const img = document.getElementById("img-foco");
img.style.width = "200px"; // altera a largura da imagem para 200 pixels