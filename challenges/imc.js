function imc(peso, altura) {
    const alturaMetros = altura / 100
    const imcCalculate = peso / (alturaMetros * alturaMetros)

    return imcCalculate.toFixed(2)
}

const resultado = imc(82, 175)

console.log(resultado)