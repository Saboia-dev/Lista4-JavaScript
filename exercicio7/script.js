document.getElementById("btnContar").onclick = function() {
    
    const totalItens = document.getElementById("listaCursos").getElementsByTagName("li");
    document.getElementById("resultadoContagem").value = totalItens.length;
};