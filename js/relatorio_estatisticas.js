

document.addEventListener("DOMContentLoaded", () => {

    
    // ELEMENTOS DO DOM
    let container = document.getElementById("relatorio");
    let cliquesContainer = document.getElementById("cliques-detalhados");
    let btnDownload = document.getElementById("btn-download");


    // LISTA FIXA DE PÁGINAS DO SITE
  
    let PAGINAS_CONHECIDAS = [
        "index.html",
        "avaliador.html",
        "desafio_coluna.html",
        "detecao_e_prevencao.html",
        "entrevistas.html",
        "explorar.html",
        "fale_connosco.html",
        "jogo_memoria.html",
        "login.html",
        "palavras_cruzadas.html",
        "partilhar_testemunho.html",
        "pessoa.html",
        "realidade_aumentada.html",
        "recursos.html",
        "sintomas.html",
        "sobre_a_escoliose.html",
        "sobre_nos.html",
        "sopa_letras.html",
        "tratamentos.html",
        "verdadeiro_falso.html",
        "viver_com_escoliose.html"
    ];

  
    // LEITURA DOS DADOS DO LOCALSTORAGE

    let raw = JSON.parse(localStorage.getItem("estatisticasSite") || "{}");

    // Se não houver dados suficientes, termina
    if (!raw.paginas) {
        container.innerHTML = "<p>Sem dados suficientes.</p>";
        if (btnDownload) btnDownload.disabled = true;
        return;
    }


    // NORMALIZAÇÃO DO NOME DAS PÁGINAS
    // Ex.: "/html/sintomas.html" -> "sintomas.html"
 
    function normalizar(nome) {
        if (!nome || nome === "/") return "index.html";
        return nome.split("/").pop().toLowerCase().trim();
    }


    // JUNÇÃO DE PÁGINAS DUPLICADAS
  
    let paginasMerge = {};

    for (let pag in raw.paginas) {
        const nomeNormalizado = normalizar(pag);

        // Cria estrutura se ainda não existir
        if (!paginasMerge[nomeNormalizado]) {
            paginasMerge[nomeNormalizado] = {
                tempos: [],
                cliques: []
            };
        }

        // Junta tempos e cliques
        paginasMerge[nomeNormalizado].tempos.push(
            ...(raw.paginas[pag].tempos || [])
        );

        paginasMerge[nomeNormalizado].cliques.push(
            ...(raw.paginas[pag].cliques || [])
        );
    }

  
    // GARANTE QUE TODAS AS PÁGINAS EXISTEM
    // (mesmo que nunca tenham sido visitadas)
  
    PAGINAS_CONHECIDAS.forEach(nome => {
        if (!paginasMerge[nome]) {
            paginasMerge[nome] = { tempos: [], cliques: [] };
        }
    });


    // FUNÇÕES AUXILIARES DE FORMATAÇÃO

    function formatMinSec(seg) {
        if (!isFinite(seg) || seg <= 0) return "0 min 00 s";
        const m = Math.floor(seg / 60);
        const s = Math.round(seg % 60);
        return `${m} min ${s.toString().padStart(2, "0")} s`;
    }

    function formatHorasMin(seg) {
        if (!isFinite(seg) || seg <= 0) return "0 h 0 min";
        const h = Math.floor(seg / 3600);
        const m = Math.round((seg % 3600) / 60);
        return `${h} h ${m} min`;
    }

    // FUNÇÕES ESTATÍSTICAS
  
    function percentil(arr, p) {
        if (!arr.length) return 0;
        const i = (arr.length - 1) * (p / 100);
        const baixo = Math.floor(i);
        const alto = Math.ceil(i);
        if (baixo === alto) return arr[baixo];
        return arr[baixo] + (arr[alto] - arr[baixo]) * (i - baixo);
    }

    function desvioPadrao(arr, media) {
        if (!arr.length) return 0;
        const variancia = arr.reduce((s, v) => s + (v - media) ** 2, 0) / arr.length;
        return Math.sqrt(variancia);
    }

    function correlacao(x, y) {
        const n = x.length;
        if (n < 2) return NaN;

        const mx = x.reduce((a, b) => a + b, 0) / n;
        const my = y.reduce((a, b) => a + b, 0) / n;

        let num = 0, dx = 0, dy = 0;

        for (let i = 0; i < n; i++) {
            num += (x[i] - mx) * (y[i] - my);
            dx += (x[i] - mx) ** 2;
            dy += (y[i] - my) ** 2;
        }

        if (dx === 0 || dy === 0) return NaN;
        return num / Math.sqrt(dx * dy);
    }

  
    // VARIÁVEIS GERAIS DO RESUMO
  
    let paginasData = [];

    let totalVisitas = 0;
    let totalCliques = 0;
    let somaTotal = 0;

    let paginaMaisTempo = "-";
    let maxTempo = 0;

    let paginaMaisRapida = "-";
    let menorMedia = Infinity;

    let paginaMaisLenta = "-";
    let maiorMedia = -Infinity;

    let paginaMaisEstavel = "-";
    let menorCV = Infinity;

    let paginaMaisVariavel = "-";
    let maiorCV = -Infinity;

  
    // PROCESSAMENTO DE CADA PÁGINA

    PAGINAS_CONHECIDAS.forEach(nome => {

        const dados = paginasMerge[nome];
        const tempos = dados.tempos;
        const cliques = dados.cliques;

        let totalTempo = 0;
        let media = 0;
        let mediana = 0;
        let minimo = 0;
        let maximo = 0;
        let p25 = 0;
        let p75 = 0;
        let dp = 0;
        let cv = 0;
        let iqr = 0;

        if (tempos.length > 0) {
            totalTempo = tempos.reduce((a, b) => a + b, 0);
            media = totalTempo / tempos.length;

            const ordenados = [...tempos].sort((a, b) => a - b);

            mediana = percentil(ordenados, 50);
            p25 = percentil(ordenados, 25);
            p75 = percentil(ordenados, 75);
            minimo = ordenados[0];
            maximo = ordenados[ordenados.length - 1];

            dp = desvioPadrao(tempos, media);
            cv = media > 0 ? dp / media : 0;
            iqr = p75 - p25;

            totalVisitas += tempos.length;
            somaTotal += totalTempo;

            if (totalTempo > maxTempo) {
                maxTempo = totalTempo;
                paginaMaisTempo = nome;
            }

            if (media < menorMedia) {
                menorMedia = media;
                paginaMaisRapida = nome;
            }

            if (media > maiorMedia) {
                maiorMedia = media;
                paginaMaisLenta = nome;
            }

            if (cv < menorCV) {
                menorCV = cv;
                paginaMaisEstavel = nome;
            }

            if (cv > maiorCV) {
                maiorCV = cv;
                paginaMaisVariavel = nome;
            }
        }

        totalCliques += cliques.length;

        paginasData.push({
            nome,
            visitas: tempos.length,
            totalTempo,
            media,
            mediana,
            minimo,
            maximo,
            p25,
            p75,
            dp,
            cv,
            iqr,
            cliques
        });
    });


    // CORRELAÇÃO TEMPO MÉDIO vs CLIQUES
  
    let xs = paginasData.filter(p => p.visitas > 0).map(p => p.media);
    let ys = paginasData.filter(p => p.visitas > 0).map(p => p.cliques.length);
    let r = correlacao(xs, ys);
    let rStr = isNaN(r) ? "N/A" : r.toFixed(2);

  
    // HTML DO RESUMO GERAL

    let html = `
        <div class="card">
            <div class="card-title">Resumo Geral</div>
            <p><strong>Total de visitas:</strong> ${totalVisitas}</p>
            <p><strong>Total de cliques:</strong> ${totalCliques}</p>
            <p><strong>Tempo total acumulado:</strong> ${formatHorasMin(somaTotal)}</p>
            <p><strong>Página com maior tempo total:</strong> ${paginaMaisTempo}</p>
            <p><strong>Página mais rápida:</strong> ${paginaMaisRapida}</p>
            <p><strong>Página mais lenta:</strong> ${paginaMaisLenta}</p>
            <p><strong>Página mais estável:</strong> ${paginaMaisEstavel}</p>
            <p><strong>Página mais variável:</strong> ${paginaMaisVariavel}</p>
            <p><strong>Correlação (tempo médio vs cliques):</strong> r = ${rStr}</p>
        </div>
    `;

    // DETALHE POR PÁGINA

    paginasData.forEach(p => {
        html += `
        <div class="card">
            <div class="page-title">${p.nome}</div>
            <table class="metrics-table">
                <tr><td>Visitas</td><td>${p.visitas}</td></tr>
                <tr><td>Tempo total</td><td>${p.visitas ? formatMinSec(p.totalTempo) : "-"}</td></tr>
                <tr><td>Média</td><td>${p.visitas ? formatMinSec(p.media) : "-"}</td></tr>
                <tr><td>Mediana</td><td>${p.visitas ? formatMinSec(p.mediana) : "-"}</td></tr>
                <tr><td>Desvio padrão</td><td>${p.visitas ? formatMinSec(p.dp) : "-"}</td></tr>
                <tr><td>Coef. Variação</td><td>${p.visitas ? p.cv.toFixed(2) : "-"}</td></tr>
                <tr><td>IQR</td><td>${p.visitas ? formatMinSec(p.iqr) : "-"}</td></tr>
                <tr><td>Cliques</td><td>${p.cliques.length}</td></tr>
            </table>
        </div>
        `;
    });

    container.innerHTML = html;

  
    // GRÁFICOS (Chart.js)
  
    new Chart(document.getElementById("graficoTempo"), {
        type: "bar",
        data: {
            labels: paginasData.map(p => p.nome),
            datasets: [{
                label: "Tempo total (min)",
                data: paginasData.map(p => p.totalTempo / 60),
                backgroundColor: "#0d7364"
            }]
        }
    });

    new Chart(document.getElementById("graficoCliques"), {
        type: "bar",
        data: {
            labels: paginasData.map(p => p.nome),
            datasets: [{
                label: "Nº de cliques",
                data: paginasData.map(p => p.cliques.length),
                backgroundColor: "#0d7364"
            }]
        }
    });

    new Chart(document.getElementById("graficoDispersao"), {
        type: "scatter",
        data: {
            datasets: [{
                label: "Tempo médio vs cliques",
                data: paginasData
                    .filter(p => p.visitas > 0)
                    .map(p => ({ x: p.media / 60, y: p.cliques.length })),
                backgroundColor: "#0d7364",
                pointRadius: 5
            }]
        }
    });

    // CLIQUES DETALHADOS

    let cliquesHTML = `
        <div class="card">
            <div class="card-title">Cliques detalhados</div>
    `;

    paginasData.forEach(p => {
        cliquesHTML += `<h3>${p.nome}</h3><ul class="clicks-list">`;

        if (p.cliques.length === 0) {
            cliquesHTML += "<li>(sem cliques registados)</li>";
        } else {
            p.cliques.forEach((c, i) => {
                let d = c.timestamp ? new Date(c.timestamp) : null;
                let hora = d
                    ? `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}:${d.getSeconds().toString().padStart(2, "0")}`
                    : "-";

                cliquesHTML += `
                    <li>
                        ${i + 1}. TAG: ${c.tag},
                        ID: ${c.id || "-"},
                        Classe: ${c.classe || "-"},
                        Texto: ${c.texto || "-"},
                        Posição: (${c.x ?? "-"}, ${c.y ?? "-"}),
                        Hora: ${hora}
                    </li>
                `;
            });
        }

        cliquesHTML += "</ul>";
    });

    cliquesHTML += "</div>";
    cliquesContainer.innerHTML = cliquesHTML;

   
    // DOWNLOAD DO RELATÓRIO EM HTML
  
    if (btnDownload) {
        btnDownload.addEventListener("click", () => {
            let fullHTML =
                "<!DOCTYPE html><html lang='pt'>" +
                document.documentElement.innerHTML +
                "</html>";

            let blob = new Blob([fullHTML], { type: "text/html" });
            let url = URL.createObjectURL(blob);

            let a = document.createElement("a");
            a.href = url;
            a.download = "relatorio_final.html";
            a.click();

            URL.revokeObjectURL(url);
        });
    }

});