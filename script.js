const display = document.querySelector('#display')
const teclado = document.querySelector('.keys')

let entradaAtual = '0'
let valorAnterior = null
let operador = null

teclado.addEventListener('click', (evento) => {
    const botao = evento.target
    if (!botao) return

    const digito = botao.dataset.digit
    const operacao = botao.dataset.op
    const acao = botao.dataset.action

    if (digito) {
        inserirDigito(digito)
        atualizarDisplay(entradaAtual)
        return
    }

    if (operacao){
        registrarOperacao(operacao)
        return
    }

    if (acao){
        executarAcao(acao)
        return
    }

    // alert(`${digito} - ${operacao} - ${acao}`)
})

const atualizarDisplay = (entrada) => {
    display.textContent = entrada
}

const inserirDigito = digito => {
    if(digito === '.' && entradaAtual.includes('.')) return

    if(entradaAtual === '0' && digito !== '.') {
        entradaAtual = digito
        return
    }
    entradaAtual += digito
}

const registrarOperacao = (operacao) => {
    if (operacao === 'raiz' || operacao === 'porcento'){
        calcularUnaria(operacao)
        return
    }

    calcularBinaria(operacao)
}

const calcularBinaria = (op) => {
    valorAnterior = Number(entradaAtual)
    operador = op
    entradaAtual = '0'
    atualizarDisplay(entrada)
    entrada = entradaAtual
    executarAcao(equals)
}


const executarAcao = acao => {

    switch (acao) {
        case 'clear':
            limparTudo()
            break
        
        case 'backspace':
            backspace()
            break

        case 'sign':
        case 'equals':
    }


    
}

const limparTudo = () => {
        entradaAtual = '0'
        valorAnterior = null
        operador = null
        atualizarDisplay(entradaAtual)
    }


const backspace = () => {
        entradaAtual = entradaAtual.length > 1 ? entradaAtual.slice(0, -1) : "0"
        atualizarDisplay(entradaAtual)
    }
// alert(botao7.textContent)