
const CCBLModel = {
    evento: {
        nome: "CCBL 2025",
        nomeCompleto: "Copa Cachaça Beatriz Lopes",
        historia: "Uma tradição que nasceu de forma descontraída entre amigos do Ensino Médio da escola Beatriz Lopes em 2022. O torneio une rivalidade saudável, resenhas pós-jogo e muita diversão. (Além de muita falta de habilidade, claro) ",
        data: "20/11/2025",
        local: "Campo do Santos Cidade Dutra",
        instagram: "https://www.instagram.com/ccbl_oficial",
        placar: {
            golsIceNal: 9,
            golsBarcemlona: 4,
            campeao: "Ice Nal"
        }
    },


    times: {
        iceNal: {
            nome: "Ice Nal",
            corPrimaria: "#EF0107", // Vermelho
            corSecundaria: "#023474", // Azul
            status: "Campeão",
            jogadores: ["Rodrigo", "Michael", "Pedrão", "Japonês", "Kauê", "Fernando", "Capassi", "Maradona", "Danilo", "Vitinho", "Cris"]
        },
        barcemlona: {
            nome: "Barcemlona",
            corPrimaria: "#004D98", // Azul
            corSecundaria: "#A50044", // Grená
            status: "Vice-Campeão",
            jogadores: ["Igão", "Hamilton", "Caitano", "Sasah", "Daniel", "Chris", "Perituh", "Wallas", "Guga", "Henrique", "Chss"]
        }
    },

    // Acervo de mídia com caminhos simulados e textos alternativos (WCAG)
    galeria: [
        {
            id: "logo-ccbl",
            url: "img/logo-ccbl.jpg",
            alt: "Logotipo oficial da CCBL 2025 apresentando um troféu dourado centralizado com um mascote de peixe sorridente vestindo uma coroa no topo. Fundo dividido em cores abstratas vermelha e azul."
        },
        {
            id: "logo-icena-l",
            url: "img/logo-icenal.jpg",
            alt: "Escudo do time Ice Nal inspirado no estilo clássico de clubes ingleses, contendo a silhueta preta de um homem de boina fumando, sobre um fundo vermelho imponente."
        },
        {
            id: "logo-barcemlona",
            url: "img/logo-barcemlona.jpg",
            alt: "Escudo do time Barcemlona em formato de brasão inspirado no Barcelona, com as cores azul e grená em listras verticais, duas canecas de chopp brindando na base e a silhueta de um homem bebendo no topo."
        },
        {
            id: "escalacao-icenal",
            url: "img/escalacao-icenal.jpg",
            alt: "Arte tática mostrando a disposição do time Ice Nal em um campo de futebol virtual, destacando o goleiro Cris e a linha ofensiva com Rodrigol na frente."
        },
        {
            id: "escalacao-barcemlona",
            url: "img/escalacao-barcemlona.jpg",
            alt: "Arte tática da escalação do Barcemlona posicionada sobre o gramado verde, destacando Henrique no gol e os jogadores distribuídos no esquema tático do elenco."
        },
        {
            id: "foto-campeao",
            url: "img/foto-campeao.jpg",
            alt: "Jogadores do Ice Nal comemorando a conquista do título no gramado sintético, pulando felizes com os braços erguidos e levantando a taça da CCBL 2025."
        },
        {
            id: "foto-vice",
            url: "img/foto-vice.jpg",
            alt: "Foto oficial do elenco do Barcemlona reunido lado a lado no Campo do Santos Cidade Dutra após a grande final do torneio."
        },
        {
            id: "foto-geral",
            url: "img/foto-geral.jpg",
            alt: "Foto coletiva de confraternização reunindo todos os atletas dos dois times, a equipe de mídia e convidados especiais posando juntos no centro do campo sintético sob um céu ensolarado."
        }
    ],

    // Função de negócio (Model) para buscar os dados de forma limpa
    obterDadosCompeticao: function() {
        return this.evento;
    },

    obterTimes: function() {
        return this.times;
    },

    obterMediaPorId: function(id) {
        return this.galeria.find(item => item.id === id);
    }
};