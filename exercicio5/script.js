var itens = document.getElementsByTagName("li");

document.getElementById("btn1").addEventListener("click", function(){
    document.getElementById("inputDisciplinas1").value = itens[0].textContent;
});

document.getElementById("btn2").addEventListener("click", function(){
    document.getElementById("inputDisciplinas2").value = itens[1].textContent;
});

document.getElementById("btn3").addEventListener("click", function(){
    document.getElementById("inputDisciplinas3").value = itens[2].textContent;
});

document.getElementById('btnTodos').addEventListener("click", function(){

    var todosItens = document.querySelectorAll('li');
    var texto = [];

    todosItens.forEach(function(item) {
        texto.push(item.textContent);
    });

    document.getElementById('inputTodos').value = texto.join(', ');
});
