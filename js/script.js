
  $('.menu-dropdown').prepend('<div id="menu-icon"><span class="primeiro"></span><span class="segundo"></span><span class="terceiro"></span></div>');
 
 $("#menu-icon").on("click", function(){
    $("nav").slideToggle()
    $(this).toggleClass("ativo");})



function Enviar() {

  var nome = document.getElementById("nomeid");

  if (nome.value != ""){
    alert('Obrigado Sr(a) ' + nome.value + ', Foi encaminhado com sucesso!')
  }
}

