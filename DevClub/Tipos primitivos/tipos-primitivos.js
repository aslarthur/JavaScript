// Dominando váriaveis e Tipos de dados

/* Váriaveis

    const ( Para valores fixos )
    let ( Para valores que podem ser alternados )
    var ( Descontinuado )
*/

const abacate = "Que isso meu filho, calma";
console.log(abacate);

/* Tipos de dados

    Strings -> Textos
    Number -> Números
    Boolean -> Booleano
    Object -> Objeto
    Null & Undefined
    Array -> Lista

*/

/* Strings */

const texto = "Que isso meu filho, calma";  
console.log(texto);

/* Numbers */

const num2 = "200 * 200";
console.log(num2);

/*Operadores aritméticos
    + (Adição)
    - (Subtração)
    / (Divisão)
    // (Divisão inteira)
    * (Multiplicação)
    ** (exponenciação)
*/


/* Boolean */


const nome = "Rodolfo";
const idade = 30;
const casado = true;

/* Object */

const usuario1 = {
    nome: "Rodolfo",
    idade: 30,
    casado: true
};

const usuario2 = {
    nome: "João",
    idade: 40,
    casado: false
};


console.log(usuario1.nome);

/* Null */

const usuarioLogado = null;

/* Undefined */

const itens = ["Carro", "Moto", "Caminhão"];

console.log(itens[3]); /* Undefined (o item 3 não existe) */

/* Array */


const meuArray = [
    {
        nome: "Rodolfo",
        idade: 30,
        casado: true
    },
    { 
        nome: "João",
        idade: 40,
        casado: false
    } 
];

console.log(meuArray[0].nome);