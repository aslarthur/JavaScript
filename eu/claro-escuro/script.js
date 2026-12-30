function mudarTema(){

    let body = document.body;
    let btn = document.querySelector("#btn");

    if (getComputedStyle(body).backgroundColor == "rgb(255, 255, 255)"){
        body.style.backgroundColor = "rgb(55, 55, 55)";
        btn.style.backgroundColor = "orange";
    }
    else{
        body.style.backgroundColor = "rgb(255, 255, 255)";
        btn.style.backgroundColor = "rgb(51, 51, 245)";
    }
}