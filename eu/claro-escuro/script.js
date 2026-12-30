function mudarTema(){ /* primeiro, criei a função que foi chamada no html*/

    /* Depois, criei essas 2 variáveis. A primeira, define o body (para mudar a cor de fundo dele futuramente) e a segunda, define o botão também (para mudar a cor de fundo dele futuramente) */

    let body = document.body;
    let btn = document.querySelector("#btn");

    /* Depois, criei uma estrutura de condicionais para fazer a mudança. */

    if (getComputedStyle(body).backgroundColor == "rgb(255, 255, 255)"){ /* Comando novo: getComputedStyle = verifica fundo que já está na página por padrão. Sem ele, essa função só funcionaria depois do primeiro click. */
        
        body.style.backgroundColor = "rgb(55, 55, 55)";
        btn.style.backgroundColor = "orange";
    }
    else{
        body.style.backgroundColor = "rgb(255, 255, 255)";
        btn.style.backgroundColor = "rgb(51, 51, 245)";
    }
}