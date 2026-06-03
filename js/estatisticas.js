
// Recolhe tempo na página e cliques, e guarda tudo em localStorage.
// Não apaga nada automaticamente. Os dados vão-se acumulando.

(function () {

    // Normaliza o nome da página para evitar duplicados
    // Ex.: "/", "/index.html", "/html/index.html" → "index.html"
    //      "/html/sintomas.html" → "sintomas.html"
    function normalizarPagina(path) {
        if (!path || path === "/") return "index.html";
        const nome = path.split("/").pop();
        return nome.toLowerCase().trim();
    }

    const pagina = normalizarPagina(window.location.pathname);

    // Marca o momento em que o utilizador entrou na página
    let inicio = Date.now();

    // Array para guardar todos os cliques desta visita
    let cliquesPagina = [];

    // Regista cada clique na página
    document.addEventListener("click", (e) => {
        cliquesPagina.push({
            tag: e.target.tagName,
            id: e.target.id || "",
            classe: e.target.className || "",
            texto: (e.target.innerText || "").trim().slice(0, 80),
            x: e.clientX,
            y: e.clientY,
            timestamp: Date.now()
        });
    });

    // Função que calcula o tempo passado e guarda tudo no localStorage
    function guardarDados() {
        const fim = Date.now();
        const tempoSegundos = (fim - inicio) / 1000; // tempo desta visita em segundos

        let stats = JSON.parse(localStorage.getItem("estatisticasSite") || "{}");
        if (!stats.paginas) stats.paginas = {};

        // Se a página ainda não existir, cria a entrada
        if (!stats.paginas[pagina]) {
            stats.paginas[pagina] = {
                tempos: [],
                cliques: []
            };
        }

        // Adiciona o tempo desta visita
        stats.paginas[pagina].tempos.push(tempoSegundos);

        // Adiciona todos os cliques desta visita
        stats.paginas[pagina].cliques.push(...cliquesPagina);

        // Guarda de volta no localStorage
        localStorage.setItem("estatisticasSite", JSON.stringify(stats));
    }

    // Guarda os dados quando o utilizador sai da página
    window.addEventListener("beforeunload", guardarDados);
    window.addEventListener("pagehide", guardarDados);

})();
