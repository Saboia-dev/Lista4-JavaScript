document.getElementById("btnAviso1").addEventListener("click", function(){
    let aviso = document.getElementsByClassName("Aviso1")[0].textContent;
    document.getElementById("resultado1").value = aviso;
});

document.getElementById("btnAviso2").addEventListener("click", function(){
    let aviso = document.getElementsByClassName("Aviso2")[0].textContent;
    document.getElementById("resultado2").value = aviso;
});