const quote =
    "O DevOps influencia o ciclo de vida do aplicativo em todas as fases do planejamento, do desenvolvimento, da entrega e da operação. Cada fase depende das demais e em uma verdadeira cultura DevOps, cada função está envolvida em cada fase.";

const keywords = [
    'planejamento',
    'desenvolvimento',
    'entrega',
    'operação'
];

const tags = [
    'CI/CD',
    'Automação',
    'Colaboração',
    'Monitoramento'
];

function renderQuote() {
    const regex = new RegExp(
        '(' + keywords.join('|') + ')',
        'gi'
    );

    const html = quote.replace(
        regex,
        '<span class="highlight">$1</span>'
    );

    document.getElementById('quote').innerHTML = html;
}

function renderTags() {
    const container = document.getElementById('tags');

    tags.forEach(function (tag) {
        const span = document.createElement('span');

        span.className = 'tag';
        span.textContent = tag;

        container.appendChild(span);
    });
}

renderQuote();
renderTags();