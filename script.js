const botao= document.getElementById('botaoidioma');

botao.addEventListener('click', function(){
    document.body.classList.toggle("fonte-alternativa");
});

const botaoo= document.getElementById('envia');

botaoo.addEventListener('click', function(){
    alert("Enviado!")
});
