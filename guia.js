var estrelas = document.querySelectorAll('.estrela');
 
var textos = {
  1: 'Não esqueça de deixar uma sugestão!',
  2: 'Não esqueça de deixar uma sugestão!',
  3: 'Não esqueça de deixar uma sugestão!',
  4: 'Não esqueça de deixar uma sugestão!',
  5: 'Não esqueça de deixar uma sugestão!'
};
 
estrelas.forEach(function(estrela) {
  // Ao passar o mouse: ilumina até a estrela atual
  estrela.addEventListener('mouseover', function() {
    var valor = this.dataset.valor;
    colorirEstrelas(valor);
  });
 
  // Ao tirar o mouse: volta para a nota salva
  estrela.addEventListener('mouseout', function() {
    var notaSalva = document.getElementById('estrelas').dataset.nota || 0;
    colorirEstrelas(notaSalva);
  });
 
  // Ao clicar: salva a nota e atualiza o texto
  estrela.addEventListener('click', function() {
    var valor = this.dataset.valor;
    document.getElementById('estrelas').dataset.nota = valor;
    document.getElementById('avaliacaoTexto').textContent = textos[valor];
    colorirEstrelas(valor);
  });
});
 
function colorirEstrelas(quantidade) {
  estrelas.forEach(function(estrela) {
    if (estrela.dataset.valor <= quantidade) {
      estrela.classList.add('ativa');
    } else {
      estrela.classList.remove('ativa');
    }
  });
}

 function enviarFormulario() {
    var nome     = document.getElementById('nome').value.trim();
    var email    = document.getElementById('email').value.trim();
    var mensagem = document.getElementById('mensagem').value.trim();
    var valido   = true;
 
    // Valida nome
    if (nome === '') {
      document.getElementById('erroNome').textContent = 'Por favor, informe seu nome.';
      valido = false;
    } else {
      document.getElementById('erroNome').textContent = '';
    }
 
    // Valida e-mail
    if (email === '') {
      document.getElementById('erroEmail').textContent = 'Por favor, informe seu e-mail.';
      valido = false;
    } else if (!email.includes('@') || !email.includes('.')) {
      document.getElementById('erroEmail').textContent = 'Informe um e-mail válido.';
      valido = false;
    } else {
      document.getElementById('erroEmail').textContent = '';
    }
 
    // Valida mensagem
    if (mensagem === '') {
      document.getElementById('erroMensagem').textContent = 'Por favor, escreva sua sugestão.';
      valido = false;
    } else {
      document.getElementById('erroMensagem').textContent = '';
    }
 
    // Se tudo certo: mostra sucesso e limpa o formulário
    if (valido) {
      document.getElementById('mensagemSucesso').style.display = 'block';
      document.getElementById('nome').value = '';
      document.getElementById('email').value = '';
      document.getElementById('mensagem').value = '';
    }
  setTimeout(function() {
        msgSucesso.style.display = 'none';
      }, 4000);
    }
 
  window.enviarFormulario = enviarFormulario;
 