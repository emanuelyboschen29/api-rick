const API_URL = 'https://rickandmortyapi.com/api/character';
let proximaPagina = null;
let paginaAnterior = null;

window.addEventListener('DOMContentLoaded', () => {
    buscar(API_URL);
});

async function buscar(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();

        exibirPersonagens(data.results);

        proximaPagina = data.info.next;
        paginaAnterior = data.info.prev;
    } catch (error) {
        console.error("Erro ao buscar personagens:", error);
    }
}

function exibirPersonagens(personagens) {
    const container = document.getElementById('personagens-container');

    const html = personagens.map(p => `
        <article class="card" onclick="verDetalhes(${p.id})">
            <img src="${p.image}" alt="${p.name}">
            <div class="card-info">
                <h3>${p.name}</h3>
                <p>Status: ${p.status}</p>
                <p>Espécie: ${p.species}</p>
            </div>
        </article>
    `).join('');

    container.innerHTML = html;
}

function verDetalhes(id) {
    window.location.href = `detalhes.html?id=${id}`;
}

/* Botões de paginação */
document.getElementById('btnNext').addEventListener('click', () => {
    if (proximaPagina) buscar(proximaPagina);
});
document.getElementById('btnPrev').addEventListener('click', () => {
    if (paginaAnterior) buscar(paginaAnterior);
});

/* Barra de busca */
document.getElementById('busca').addEventListener('input', async (e) => {
    const nome = e.target.value.trim();

    if (nome === "") {
        buscar(API_URL);
        return;
    }

    try {
        const resp = await fetch(`${API_URL}?name=${nome}`);
        const data = await resp.json();
        exibirPersonagens(data.results);
    } catch {
        document.getElementById('personagens-container').innerHTML = "<h2>Nenhum personagem encontrado 😢</h2>";
    }
});
