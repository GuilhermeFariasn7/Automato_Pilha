// Classe principal do Autômato de Pilha
class AutomatoPilha {
    constructor() {
        this.estadoAtual = 'q0';
        this.pilha = [];
        this.entrada = '';
        this.posicaoEntrada = 0;
        this.passos = [];
        this.emExecucao = false;
    }

    // Reinicia o autômato
    reiniciar() {
        this.estadoAtual = 'q0';
        this.pilha = [];
        this.entrada = '';
        this.posicaoEntrada = 0;
        this.passos = [];
        this.emExecucao = false;
    }

    // Configura uma nova palavra para simulação
    configurar(entrada) {
        this.reiniciar();
        this.entrada = entrada;
        this.registrarPasso('Configuração inicial');
    }

    // Executa um passo da simulação
    executarPasso() {
        // TODO: Implementar a lógica do autômato
        console.log('Executando passo...');
    }

    // Executa simulação completa
    executarCompleto() {
        // TODO: Implementar execução completa
        console.log('Executando simulação completa...');
    }

    // Registra um passo na tabela
    registrarPasso(transicao) {
        const passo = {
            numero: this.passos.length + 1,
            estado: this.estadoAtual,
            entradaRestante: this.entrada.substring(this.posicaoEntrada),
            pilha: [...this.pilha].reverse().join(''), // base → topo
            transicao: transicao
        };
        this.passos.push(passo);
        return passo;
    }
}

// Instância global do autômato
const automato = new AutomatoPilha();

// Inicialização quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    const inputWord = document.getElementById('inputWord');
    const runBtn = document.getElementById('runBtn');
    const stepBtn = document.getElementById('stepBtn');
    const resetBtn = document.getElementById('resetBtn');
    const stepsBody = document.getElementById('stepsBody');
    const resultDiv = document.getElementById('result');

    // TODO: Implementar event listeners e lógica de interface
    console.log('Simulador carregado!');
    
    runBtn.addEventListener('click', function() {
        const palavra = inputWord.value.trim();
        if (palavra) {
            automato.configurar(palavra);
            automato.executarCompleto();
            // TODO: Atualizar interface com resultados
        }
    });
});