
    const form = document.getElementById('formulario');

    function mostrarDadosSalvos() {
      const dados = JSON.parse(localStorage.getItem('formularioContato'));

      if (dados) {
        document.getElementById('exibeNome').textContent = dados.nome;
        document.getElementById('exibeEmail').textContent = dados.email;
        document.getElementById('exibeNumero').textContent = dados.numero;
        document.getElementById('exibeMensagem').textContent = dados.mensagem;
        document.getElementById('dadosSalvos').style.display = 'block';
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const nome = document.getElementById('nome').value;
      const email = document.getElementById('email').value;
      const numero = document.getElementById('numero').value;
      const mensagem = document.getElementById('mensagem').value;

      const dados = { nome, email, numero, mensagem };

      localStorage.setItem('formularioContato', JSON.stringify(dados));

      alert('Obrigado, Contato enviando!');
      form.reset();
      mostrarDadosSalvos();
    });

   
    window.addEventListener('load', mostrarDadosSalvos);
 