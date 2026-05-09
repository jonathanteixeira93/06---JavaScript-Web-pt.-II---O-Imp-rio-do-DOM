/*

Alterando e acessando textos e HTML no JavaScript

textContent: Acessa ou altera o texto de um elemento, ignorando as tags HTML.
Se o elemento tiver tags HTML, elas serão ignoradas e apenas o texto será retornado ou alterado.
exemplo: <p>Olá <strong>Mundo</strong></p>
textContent retornará "Olá Mundo", ignorando a tag <strong>.

innerText: Acessa ou altera o texto de um elemento, mas considera as tags HTML. Se o elemento tiver tags HTML, 
elas serão incluídas no retorno ou na alteração do conteúdo.
exemplo: <p>Olá <strong>Mundo</strong></p>
innerText retornará "Olá Mundo", mas se você alterar o innerText para "Olá <em>JavaScript</em>", o resultado será "Olá JavaScript", ignorando a tag <em>.

innerHTML: Acessa ou altera o conteúdo HTML de um elemento. Se o elemento tiver tags HTML, 
elas serão incluídas no retorno ou na alteração do conteúdo.
exemplo: <p>Olá <strong>Mundo</strong></p>
innerHTML retornará "Olá <strong>Mundo</strong>", incluindo a tag <strong>. Se você alterar o innerHTML para "Olá <em>JavaScript</em>",
 o resultado será "Olá <em>JavaScript</em>", incluindo a tag <em>.



*/

const element = document.querySelector('.paragrafo-js');

element.innerHTML = "Olá <em>JavaScript</em>"; // altera o conteúdo HTML do elemento

// Acessando o texto do título usando textContent
console.log(element.textContent); // só leva em conta o HTML
console.log(element.innerText); // leva em conta o CSS
console.log(element.innerHTML); // tras tudo

