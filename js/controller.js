/*Faz a ponte rigorosa entre o Model (Dados) e a View (Interface).
 */

const CCBLController = {
    iniciar: function() {
        // 1. Solicita todos os dados necessários ao Model
        const dadosEvento = CCBLModel.obterDadosCompeticao();
        const dadosTimes = CCBLModel.obterTimes();
        const dadosGaleria = CCBLModel.galeria;

        // 2. Envia os dados para a View renderizar a tela
        CCBLView.renderizarTextos(dadosEvento);
        CCBLView.renderizarPlacar(dadosEvento, dadosTimes);
        CCBLView.renderizarImagens(dadosGaleria);
        
        console.log("Sistema MVC da CCBL inicializado com sucesso!");
    }
};

// Dispara o Controller apenas quando o HTML estiver 100% carregado pelo navegador
document.addEventListener('DOMContentLoaded', CCBLController.iniciar);