document.getElementById("btnCurso").addEventListener
("click", function(){
var curso = document.querySelector("#listaCursos li");
document.getElementById("inputCurso").value = curso.textContent;

});