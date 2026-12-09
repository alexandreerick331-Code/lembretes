const btnSalvar = document.getElementById('btnSalvar');

const CHAVE = 'atividades';
const lista = document.getElementById('conteinderCent');
const inputTitulo = document.getElementById('titulo');
const inputDescricao = document.getElementById('descricao');

function carregar() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE)) || [];
    } catch {
        return [];
    }
}

function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(atividades));
}

let atividades = carregar();

function criarCard(atividade) {
    const card = document.createElement('div');
    card.className = 'atividade1';

    const inicial = document.createElement('p');
    inicial.textContent = atividade.titulo[0].toUpperCase();

    const barra = document.createElement('div');
    barra.className = 'BarraVerticalAtivi';

    const titulo = document.createElement('p');
    titulo.textContent = atividade.titulo;

    card.append(inicial, barra, titulo);
    ativarArraste(card, atividade.id);
    return card;
}

function renderizar() {
    lista.innerHTML = '';
    atividades.forEach(a => lista.appendChild(criarCard(a)));
}

btnSalvar.addEventListener('click', () => {
    const titulo = inputTitulo.value.trim();
    if (!titulo) return;

    atividades.push({
        id: Date.now(),
        titulo: titulo,
        descricao: inputDescricao.value.trim()
    });

    salvar();
    renderizar();
    inputTitulo.value = '';
    inputDescricao.value = '';
    location.hash = '';
});

function ativarArraste(card, id) {
    let inicioX = 0;
    let deltaX = 0;
    let arrastando = false;

    card.addEventListener('pointerdown', e => {
        arrastando = true;
        inicioX = e.clientX;
        deltaX = 0;
        card.setPointerCapture(e.pointerId);
        card.style.transition = 'none';
    });

    card.addEventListener('pointermove', e => {
        if (!arrastando) return;
        deltaX = e.clientX - inicioX;
        card.style.transform = `translateX(${deltaX}px)`;
        card.style.opacity = 1 - Math.abs(deltaX) / card.offsetWidth;
    });

    function soltar() {
        if (!arrastando) return;
        arrastando = false;
        card.style.transition = 'transform 0.25s ease, opacity 0.25s ease';

        if (Math.abs(deltaX) > card.offsetWidth * 0.4) {
            // arrastou o suficiente: sai da tela e é excluído
            card.style.transform = `translateX(${deltaX > 0 ? '100%' : '-100%'})`;
            card.style.opacity = 0;
            setTimeout(() => {
                atividades = atividades.filter(a => a.id !== id);
                salvar();
                card.remove();
            }, 250);
        } else {
            // arrastou pouco: volta ao lugar
            card.style.transform = '';
            card.style.opacity = 1;
        }
    }

    card.addEventListener('pointerup', soltar);
    card.addEventListener('pointercancel', soltar);
}

renderizar();