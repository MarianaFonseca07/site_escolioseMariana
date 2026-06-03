// Quando o formulário for enviado
document.getElementById("formContacto").addEventListener("submit", function (e) {

  // Impede que a página recarregue
  e.preventDefault();

  // Buscar valores dos campos

  let nome = document.getElementById("nome").value.trim();
  let email = document.getElementById("email").value.trim();
  let telemovel = document.getElementById("telemovel").value.trim();
  let assunto = document.getElementById("assunto").value.trim();
  let mensagem = document.getElementById("mensagem").value.trim();


  // Validar campos vazios

  if (nome === "") {
    alert("Escreva o nome.");
    return;
  }

  if (email === "") {
    alert("Escreva o email.");
    return;
  }

  if (telemovel === "") {
    alert("Escreva o telemóvel.");
    return;
  }

  if (assunto === "") {
    alert("Escreva o assunto.");
    return;
  }

  if (mensagem === "") {
    alert("Escreva a mensagem.");
    return;
  }

  // Criar objeto do contacto

  let novoContacto = {
    nome: nome,
    email: email,
    telemovel: telemovel,
    assunto: assunto,
    mensagem: mensagem
  };

  // Buscar contactos guardados
 
  let contactos = localStorage.getItem("contactos");

  // Se não existir nada cria um array vazio
  if (contactos === null) {
    contactos = [];
  } else {
    contactos = JSON.parse(contactos);
  }

  // Adicionar novo contacto

  contactos.push(novoContacto);

  
  // Guardar novamente

  localStorage.setItem(
    "contactos",
    JSON.stringify(contactos)
  );

  // Mostrar na consola
  console.log(contactos);


  // Mostrar mensagem sucesso

  let mensagemSucesso =
    document.getElementById("mensagemSucesso");

  mensagemSucesso.innerText =
    "Mensagem enviada!";

  // Limpar formulário
 
  this.reset();

  // Apagar mensagem após 3s

  setTimeout(function () {

    mensagemSucesso.innerText = "";

  }, 3000);

});