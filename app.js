let listaNumeros = [];
let limiteNumero = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoTela(tag, texto) {
        let campo = document.querySelector(tag);
        campo.innerHTML = texto;
        responsiveVoice.speak(texto, 'Brazilian Portuguese Female', { rate: 1.2 });
}

function exibirMensagemInicial() {
        exibirTextoTela('h1', 'Jogo do numero secreto');
        exibirTextoTela('p', `Escolha um numero entre 1 e ${limiteNumero}`);
}

exibirMensagemInicial();


function verificarChute() {
        let chute = document.querySelector('input').value;
        let tentNum = tentativas > 1 ? 'tentativas' : 'tentativa';
        if (chute == numeroSecreto) {
                exibirTextoTela('h1', 'Parabéns, você acertou!');
                let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${tentNum}!`;
                exibirTextoTela('p', mensagemTentativas);
                document.getElementById('reiniciar').removeAttribute('disabled');
                let imagem = document.querySelector('.container__imagem-angrybird');
                imagem.src = "./img/iaangrybird.png";
                document.body.classList.add("acertou");
                console.log('acertou');
        } else
                if (chute > numeroSecreto) {
                        exibirTextoTela('p', 'Você errou! Tente um número menor.');
                } else {
                        exibirTextoTela('p', 'Você errou! Tente um número maior.');
                }
        tentativas++;
        limparCampo();
}

function reiniciarJogo() {
        numeroSecreto = gerarNumeroAleatorio();
        limparCampo();
        tentativas = 1;
        exibirMensagemInicial();
        document.getElementById('reiniciar').setAttribute('disabled', true);
        let imagem = document.querySelector('.container__imagem-angrybird');
        imagem.src = "./img/angry-bird.png";
        document.body.classList.remove("acertou");
        
}

function gerarNumeroAleatorio() {
        let numeroEscolhido = Math.floor(Math.random() * limiteNumero) + 1;
        let quantidadeElementosLista = listaNumeros.length
        if (quantidadeElementosLista == limiteNumero) {
                listaNumeros = [];
        }


        if (listaNumeros.includes(numeroEscolhido)) {
                return gerarNumeroAleatorio();
        } else {
                listaNumeros.push(numeroEscolhido);
                console.log(listaNumeros);
                return numeroEscolhido;
        }
}

function limparCampo() {
        chute = document.querySelector('input');
        chute.value = '';
}

