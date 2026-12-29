let listaDeNumerosSorteados = [];
let numeroLimite =  10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas  = 1;

exibirMensagemInicial();

function exibiTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto,'Brazilian Portuguese Female',{rate:1.1});
}

function verificarChute() {
        let chute = document.querySelector('input').value;

        if (chute == numeroSecreto) {
            exibiTextoNaTela('h1','Voce Acertou!');
            let palavraTentativas = tentativas == 1 ? 'tentativa' : 'tentativas';
            let mensagemTentativas = `você descobriu o numero secreto com ${tentativas} ${palavraTentativas}`;
            exibiTextoNaTela('p', mensagemTentativas);
            document.getElementById('reiniciar').removeAttribute('disabled');
        } else {

            exibiTextoNaTela('h1','Voce Errou!');   
            exibiTextoNaTela('p','Tente novamente ');
            if (chute > numeroSecreto) {
                exibiTextoNaTela('p','O numero secreto é menor');
            } else {
                exibiTextoNaTela('p','O numero secreto é maior');
            }
            tentativas++;
            limparCampo();
        }
        
}

function gerarNumeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeNumerosSorteados = listaDeNumerosSorteados.length;  
    // Limpa Lista se a quantidade de numeros for igual ao numero limite
    if (quantidadeDeNumerosSorteados == numeroLimite) { 
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;
    limparCampo();
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

function exibirMensagemInicial() {
    exibiTextoNaTela('h1', 'Jogo do Numero Secreto');
    exibiTextoNaTela('p', 'Informe um numero de 01 a 10');
}