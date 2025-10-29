const idFilha = document.getElementById("id-filha");
const idAnterior = document.getElementById("Anterior");
const idProximo = document.getElementById("Proximo");
const listImagem = ["img-conquest", "img-invencivel", "img-omniman"];
let indiceImagem = 0;

idProximo.addEventListener("click", () => {
    indiceImagem++;
    if (indiceImagem > listImagem.length - 1) {
        indiceImagem = 0;
    }
    atualizar();
});

idAnterior.addEventListener("click", () => {
    indiceImagem--;
    if (indiceImagem < 0) {
        indiceImagem = listImagem.length - 1;
    }
    atualizar();
});

function atualizar() {
    idFilha.classList.remove(...listImagem);
    idFilha.classList.add(listImagem[indiceImagem]);
}

atualizar();
