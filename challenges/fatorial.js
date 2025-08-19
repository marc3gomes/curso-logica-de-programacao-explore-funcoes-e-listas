const calculateValue = (value) => {
    let resultado = 1

    for (let i = 1; i <= value; i++) {
        resultado *= i
        
    }

    return resultado
}

const resultadoOperation = calculateValue(5)

console.log(resultadoOperation)

function calculateValue2(value) {
    let resultado = 1
    let i = 1

    while (i <= value) {
        resultado *= i
        i++
    }
    
    return resultado
}

const resultadoOperation2 = calculateValue(5)

console.log(resultadoOperation2)

function fatorial(value, memo = {}) {
    if (value in memo) {
        return memo[value]
    }

    if (value <= 1) {
        return 1
    }

    memo[value] = value * fatorial(value - 1, memo)

    return memo[value]
}

const resultadoOperation3 = fatorial(5)

console.log(resultadoOperation3)