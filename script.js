// Função para mudar o texto das regras dinamicamente
function mostrarRegra(tipoRegra) {
    const painel = document.getElementById('painel-regra');
    
    // Objeto contendo os textos de cada regra
    const regras = {
        fora: "<strong>Fora do Ringue (Dohyo):</strong> O primeiro lutador que tocar o chão fora do círculo de cordas (mesmo com a ponta do pé ou o cabelo) perde a luta imediatamente.",
        chao: "<strong>Toque no Chão:</strong> Perde o lutador que tocar o chão dentro do ringue com qualquer parte do corpo que não seja a sola dos pés. Se o joelho, a mão ou o cotovelo encostarem, a luta acaba.",
        proibido: "<strong>Golpes Proibidos (Kinjite):</strong> É proibido dar socos com os punhos fechados, puxar o cabelo, dar chutes no peito ou abdômen, e golpear os olhos do adversário."
    };

    // Aplica o texto baseado na escolha do usuário com um efeito simples de transição
    painel.style.opacity = 0;
    
    setTimeout(() => {
        painel.innerHTML = regras[tipoRegra];
        painel.style.opacity = 1;
        painel.style.transition = "opacity 0.5s";
    }, 150);
}