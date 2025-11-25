// Script para validação de formulário (simples exemplo)
document.querySelector('form').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio do formulário
    alert('Sua mensagem foi enviada com sucesso!');
});
