
// FUNÇÃO: IR BUSCAR UTILIZADORES AO LOCALSTORAGE

function getUsers() {

  // Vai buscar a string "users" guardada no localStorage
  let users = localStorage.getItem("users");

  // Se não existir nada, devolve um array vazio
  if (users === null) {
    return [];
  }

  // Converte de texto (JSON) para array de objetos
  return JSON.parse(users);
}



// FUNÇÃO: GUARDAR UTILIZADORES NO LOCALSTORAGE

function saveUsers(users) {

  // Converte o array para texto e guarda no localStorage
  localStorage.setItem("users", JSON.stringify(users));
}



// FUNÇÃO: MOSTRAR FORMULÁRIO DE REGISTO

function mostrarRegisto() {

  // Esconde o login
  document.getElementById("loginBox").classList.add("hidden");

  // Mostra o registo
  document.getElementById("registoBox").classList.remove("hidden");
}



// FUNÇÃO: MOSTRAR FORMULÁRIO DE LOGIN

function mostrarLogin() {

  // Mostra login
  document.getElementById("loginBox").classList.remove("hidden");

  // Esconde registo
  document.getElementById("registoBox").classList.add("hidden");
}


// FUNÇÃO: VALIDAR UM CAMPO

function validarCampo(id, erroId, mensagem) {

  // Vai buscar o valor do input
  let valor = document.getElementById(id).value;

  // Se estiver vazio
  if (valor === "") {

    // Mostra mensagem de erro no span
    document.getElementById(erroId).innerText = mensagem;

    // Diz que não é válido
    return false;
  }

  // Se estiver preenchido limpa erro
  document.getElementById(erroId).innerText = "";

  // Campo válido
  return true;
}



// FUNÇÃO: VERIFICAR FORÇA DA PASSWORD

function verificarForca() {

  // Vai buscar a password escrita no registo
  let pass = document.getElementById("regPassword").value;

  // Elemento onde vai aparecer "Fraca / Média / Forte"
  let forca = document.getElementById("forcaPassword");

  // Começa nível da password em 0
  let nivel = 0;

  // +1 se tiver pelo menos 6 caracteres
  if (pass.length >= 6) nivel++;

  // +1 se tiver letras maiúsculas
  if (/[A-Z]/.test(pass)) nivel++;

  // +1 se tiver números
  if (/[0-9]/.test(pass)) nivel++;

  // +1 se tiver símbolos especiais
  if (/[\W]/.test(pass)) nivel++;

  // Se não houver password escrita limpa texto
  if (pass.length === 0) {
    forca.innerText = "";
    return;
  }

  // Define força da password
  if (nivel <= 1) {

    forca.innerText = "Fraca";
    forca.style.color = "red";

  } else if (nivel === 2) {

    forca.innerText = "Média";
    forca.style.color = "orange";

  } else {

    forca.innerText = "Forte";
    forca.style.color = "green";
  }
}



// FUNÇÃO: REGISTAR NOVO UTILIZADOR

function registar() {

  // Vai buscar valores do formulário
  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let telemovel = document.getElementById("telemovel").value;
  let password = document.getElementById("regPassword").value;
  let ano = document.getElementById("ano").value;

  // Valida todos os campos obrigatórios
  let valido =
    validarCampo("nome", "erroNome", "Preenche o nome") &&
    validarCampo("email", "erroEmail", "Preenche o email") &&
    validarCampo("telemovel", "erroTelemovel", "Preenche o telemóvel") &&
    validarCampo("regPassword", "erroPassword", "Preenche a password") &&
    validarCampo("ano", "erroAno", "Preenche o ano");

  // Se algum campo falhar, para aqui
  if (!valido) return;

  // Verifica se password é muito fraca
  if (password.length < 6) {
    document.getElementById("erroPassword").innerText =
      "Password muito fraca";
    return;
  }

  // Vai buscar utilizadores já existentes
  let users = getUsers();

  // Verifica se já existe email ou telemóvel igual
  let existe = users.find(function (u) {
    return u.email === email || u.telemovel === telemovel;
  });

  // Se já existir alguém
  if (existe) {

    // Se o email já existir
    if (existe.email === email) {
      document.getElementById("erroEmail").innerText =
        "Este email já existe";
    }

    // Se o telemóvel já existir
    else {
      document.getElementById("erroTelemovel").innerText =
        "Este telemóvel já existe";
    }

    return;
  }

  // Cria novo utilizador
  let novoUser = {
    nome: nome,
    email: email,
    telemovel: telemovel,
    password: password,
    ano: ano
  };

  // Adiciona ao array
  users.push(novoUser);

  // Guarda no localStorage
  saveUsers(users);

  // Mostra mensagem de sucesso
  mostrarMensagem("Conta criada com sucesso!");

  // Volta para o login
  mostrarLogin();
}


// FUNÇÃO: LOGIN

function login() {

  // Vai buscar utilizadores guardados
  let users = getUsers();

  // Dados inseridos no login
  let userInput = document.getElementById("loginUser").value;
  let passInput = document.getElementById("loginPass").value;

  // Valida campos do login
  if (
    !validarCampo("loginUser", "erroLoginUser", "Preenche este campo") ||
    !validarCampo("loginPass", "erroLoginPass", "Preenche a password")
  ) {
    return;
  }

  // Procura utilizador por email ou telemóvel
  let user = users.find(function (u) {
    return u.email === userInput || u.telemovel === userInput;
  });

  // Se não existir utilizador
  if (!user) {
    document.getElementById("erroLoginUser").innerText =
      "Utilizador não encontrado";
    return;
  }

  // Se password estiver errada
  if (user.password !== passInput) {
    document.getElementById("erroLoginPass").innerText =
      "Palavra-passe incorreta";
    return;
  }

  // Guarda utilizador logado
  localStorage.setItem("userLogged", JSON.stringify(user));

  // Mostra mensagem de sucesso
  mostrarMensagem("Login bem-sucedido!");

  // Redireciona depois de 0.8 segundos
  setTimeout(function () {
    window.location.href = "../html/explorar.html";
  }, 800);
}



// FUNÇÃO: MOSTRAR MENSAGENS

function mostrarMensagem(msg, erro = false) {

  // Caixa onde aparece a mensagem
  let box = document.getElementById("mensagem");

  // Mostra a caixa
  box.style.display = "block";

  // Se for erro ou sucesso muda cor
  if (erro) {
    box.style.background = "#f8d7da";
    box.style.color = "red";
  } else {
    box.style.background = "#d4edda";
    box.style.color = "green";
  }

  // Escreve a mensagem
  box.innerText = msg;
}


// FUNÇÃO: ESQUECI PASSWORD

function esqueciSenha() {

  // Mostra mensagem simples
  mostrarMensagem("Funcionalidade não implementada");
}



// FUNÇÃO: VOLTAR ATRÁS

function voltar() {

  // Volta para a página anterior do navegador
  window.history.back();
}