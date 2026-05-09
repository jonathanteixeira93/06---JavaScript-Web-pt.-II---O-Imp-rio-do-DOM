/*

document - HTML

 - getElementById -> É o mais utilizado, ele busca um elemento pelo seu ID, que é único. Ele retorna um elemento ou null se não encontrar.
 exemplo: document.getElementById('input') -> retorna o elemento com o ID 'input'

 - getElementByClassName -> Busca elementos pela sua classe. Retorna uma NodeList com todos os elementos que possuem a classe especificada.
 exemplo: document.getElementsByClassName('paragrafo-js') -> retorna uma NodeList com todos os elementos que possuem a classe 'paragrafo-js'

 - getElementByTagName -> Busca elementos pelo seu nome de tag. Retorna uma NodeList com todos os elementos que possuem a tag especificada.
 exemplo: document.getElementsByTagName('p') -> retorna uma NodeList com todos os elementos <p>

 - getElementByName -> Busca elementos pelo seu atributo name. Retorna uma NodeList com todos os elementos que possuem o atributo name especificado.
 exemplo: document.getElementsByName('nome') -> retorna uma NodeList com todos os elementos que possuem o atributo name='nome'



-  querySelector -> Busca o primeiro elemento que corresponde ao seletor CSS especificado. Retorna um elemento ou null se não encontrar.
 exemplo: document.querySelector('.paragrafo-js') -> retorna o primeiro elemento que possui a classe 'paragrafo-js'

- querySelectorAll -> Busca todos os elementos que correspondem ao seletor CSS especificado. Retorna uma NodeList com todos os elementos encontrados.
 exemplo: document.querySelectorAll('.paragrafo-js') -> retorna uma NodeList com todos os elementos que possuem a classe 'paragrafo-js'


*/


const input = document.getElementById('input')

console.log(input)

const paragrafo = document.getElementsByClassName('paragrafo-js')

console.log(paragrafo)

const tagh1 = document.getElementsByTagName('h1')

console.log(tagh1)

const name = document.getElementsByName('nome-completo')

console.log(name)

const querySelector = document.querySelector('.paragrafo-js') //id usa-se #, class usa-se . e tag usa-se o nome da tag

console.log(querySelector)

const querySelectorAll = document.querySelectorAll('p')
console.log(querySelectorAll)