let listaDeNumerosSorteados = [];//lista 
let numeroLimite = 10; // numero de n° da lista para sortear
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){ // aparecer para o usuario o texto, pega a informação do HTML
    let campo = document.querySelector(tag);// procura no HTML o elemento que corresponde ao seletor passado.
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2}); //pelo link no HTML, essa linha faz falar o que tá escrito na tela para o usuario
}
function exibirMesagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número Secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}
exibirMesagemInicial();

function verificarChute(){
    let chute = document.querySelector('input').value; //pega o valor digitado 

    if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute ('disabled');//seleciona pelo id do butão e habilita o botão reiniciar
    } else {
        if (chute > numeroSecreto){
            exibirTextoNaTela('p', 'O número secreto é menor');
        }else {
           exibirTextoNaTela('p','O número secreto é maior');
        }
        tentativas++
        limparCampo();
}   } 

function gerarNumeroAleatorio(){
    let numeroEscolhido =  parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;//length tamanho da lista 

    if (quantidadeDeElementosNaLista == numeroLimite){//zerar a lista do n° sorteados caso tenha sorteado todos os n° da lista
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)){//verifica se o numero escolhido já foi sorteado
        return gerarNumeroAleatorio(); 
    }else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = ''; //é a propriedade que guarda o valor digitado dentro do campo <input>.
}
function reiniciarJogo (){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMesagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);//quando reiniciado o jogo desabilita o botão
}