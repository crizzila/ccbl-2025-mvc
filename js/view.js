/*
 Gerencia a renderização dos dados na tela, criando elementos semânticos.
 */

const CCBLView = {
    // Renderiza os textos simples
    renderizarTextos: function(evento) {
        
    document.getElementById('titulo-principal').textContent = "CCBL";
    document.getElementById('subtitulo-evento').textContent = evento.nomeCompleto;
        document.getElementById('texto-historia').textContent = evento.historia;
        document.getElementById('data-evento').textContent = evento.data;
        document.getElementById('local-evento').textContent = evento.local;
        document.getElementById('nome-campeao').textContent = evento.placar.campeao;
        document.getElementById('btn-instagram').href = evento.instagram;
    },

    // Renderiza os nomes e os gols
    renderizarPlacar: function(evento, times) {
        document.getElementById('nome-icenal').textContent = times.iceNal.nome;
        document.getElementById('gols-icenal').textContent = evento.placar.golsIceNal;
        
        document.getElementById('nome-barcemlona').textContent = times.barcemlona.nome;
        document.getElementById('gols-barcemlona').textContent = evento.placar.golsBarcemlona;
    },

    // Renderiza as imagens aplicando as tags semânticas e regras de acessibilidade (WCAG)
    renderizarImagens: function(galeria) {
        // Função auxiliar interna para gerar o HTML das imagens
        const criarImagemHTML = (idBusca, usaFigure = false, textoLegenda = "") => {
            const media = galeria.find(item => item.id === idBusca);
            if (!media) return ''; // Prevenção de erro caso a imagem não exista
            
            const imgTag = `<img src="${media.url}" alt="${media.alt}" class="img-fluida">`;
            
            // Se pedir figure, constrói a tag com a legenda visível abaixo (figcaption)
            if (usaFigure) {
                return `
                <figure class="cartao-imagem">
                    ${imgTag}
                    <figcaption>${textoLegenda}</figcaption>
                </figure>`;
            }
            return imgTag; // Retorna só a imagem para logos puros
        };

        // Injetando as Logos Puras
        document.getElementById('logo-destaque').innerHTML = criarImagemHTML("logo-ccbl");
        document.getElementById('marca-dagua-container').innerHTML = criarImagemHTML("logo-ccbl");
        document.getElementById('escudo-icenal').innerHTML = criarImagemHTML("logo-icena-l");
        document.getElementById('escudo-barcemlona').innerHTML = criarImagemHTML("logo-barcemlona");

        // Injetando as Escalações (Com legendas semânticas)
        document.getElementById('container-escalacoes').innerHTML = 
            criarImagemHTML("escalacao-icenal", true, "Tática e Escalação - Ice Nal") +
            criarImagemHTML("escalacao-barcemlona", true, "Tática e Escalação - Barcemlona");

        // Injetando a Galeria de Fotos e Comemorações (Com legendas semânticas)
        document.getElementById('container-galeria').innerHTML = 
            criarImagemHTML("foto-campeao", true, "🏆 Ice Nal levantando a taça de Campeão da CCBL 2025!") +
            criarImagemHTML("foto-vice", true, "Elenco do Barcemlona reunido após a grande final.") +
            criarImagemHTML("foto-geral", true, "A Tradição: Todos os atletas, amigos e equipe reunidos.");
    }
};