
const abrirConfig = document.getElementById("abrirConfiguracoes");
const fecharConfig = document.getElementById("fecharConfiguracoes");
const overlay = document.getElementById("configOverlay");

abrirConfig.addEventListener("click", () => {
    overlay.classList.add("ativo");
});

fecharConfig.addEventListener("click", () => {
    overlay.classList.remove("ativo");
});

overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
        overlay.classList.remove("ativo");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        overlay.classList.remove("ativo");
    }
});

const botoesTema = document.querySelectorAll(".tema-btn");

function aplicarTema(tema) {

    document.documentElement.setAttribute("data-tema", tema);

    localStorage.setItem("temaAtlas", tema);

    botoesTema.forEach(botao => {

        botao.classList.remove("selecionado");

        if (botao.dataset.escolha === tema) {
            botao.classList.add("selecionado");
        }

    });

}

const temaSalvo = localStorage.getItem("temaAtlas") || "roxo";

aplicarTema(temaSalvo);

botoesTema.forEach(botao => {

    botao.addEventListener("click", () => {

        const temaEscolhido = botao.dataset.escolha;

        aplicarTema(temaEscolhido);

    });
});
