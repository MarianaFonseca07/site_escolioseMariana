// FUNÇÃO: IR BUSCAR UTILIZADOR GUARDADO NA SESSÃO 
function getUserLogged() {
    // Vai ao localStorage procurar o utilizador logado
    // Converte de texto (JSON) para objeto JavaScript
    // Se não existir, devolve null
    return JSON.parse(localStorage.getItem("userLogged")) || null;
}


//  FUNÇÃO: TERMINAR SESSÃO (LOGOUT) 
function logout() {
    // Remove o utilizador guardado no localStorage (faz logout)
    localStorage.removeItem("userLogged");

    // Recarrega a página para atualizar interface (volta ao estado inicial)
    window.location.reload();
}


//  QUANDO A PÁGINA CARREGA 
document.addEventListener("DOMContentLoaded", () => {

    //  ELEMENTOS DO DOM 
    let userIcon = document.getElementById("userIcon"); // ícone do utilizador
    let dropdown = document.getElementById("userDropdown"); // menu dropdown
    let userName = document.getElementById("userName"); // nome ou texto login
    let logoutOption = document.getElementById("logoutOption"); // botão logout

    // Vai buscar o utilizador atual (se existir sessão)
    let user = getUserLogged();

    //  MOSTRAR ESTADO DO UTILIZADOR 
    if (user) {
        // Se estiver logado → mostra o nome do utilizador
        userName.innerText = user.nome;

        // Mostra opção de logout
        logoutOption.classList.remove("escondido");
    } else {
        // Se não estiver logado → mostra "Iniciar sessão"
        userName.innerText = "Iniciar sessão";
    }


    //  ABRIR MENU AO PASSAR O RATO 
    userIcon.addEventListener("mouseenter", () => {
        // Remove classe escondido → mostra dropdown
        dropdown.classList.remove("escondido");
    });


    //  FECHAR MENU AO SAIR DO CONTAINER 
    userMenu = document.querySelector(".user-menu");

    userMenu.addEventListener("mouseleave", () => {
        // Esconde dropdown quando o rato sai da área do menu
        dropdown.classList.add("escondido");
    });


    //  CLIQUE NO NOME DO UTILIZADOR 
    userName.addEventListener("click", () => {

        // Se não houver utilizador logado → vai para login
        if (!user) window.location.href = "../html/login.html";
    });


    //  FAZER LOGOUT 
    logoutOption.addEventListener("click", logout);


    //  BLOQUEAR BOTÕES DO EXPLORAR SE NÃO HOUVER LOGIN 
    let botoes = document.querySelectorAll(".card .button");

    // Só executa se existirem botões
    if (botoes.length > 0) {

        botoes.forEach(btn => {

            // Se NÃO houver utilizador logado
            if (!user) {

                // Adiciona classe visual de bloqueio
                btn.classList.add("bloqueado");

                // Bloqueia clique no botão
                btn.addEventListener("click", (e) => {
                    e.preventDefault(); // impede navegação

                    let msgSessao = document.getElementById("mensagemSessao");

                    // Mostra mensagem de aviso ao utilizador
                    if (msgSessao) {
                        msgSessao.innerText =
                            "Tens de iniciar sessão para aceder a este conteúdo.";

                        msgSessao.classList.remove("escondido");

                        // Esconde a mensagem depois de 4 segundos
                        setTimeout(() => {
                            msgSessao.classList.add("escondido");
                        }, 4000);
                    }
                });
            }
        });
    }
});