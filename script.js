const inputValor = document.getElementById('valor');
const btnCalcular = document.getElementById('calcular');
const displayTempo = document.getElementById('resTempo');
const displayTroco = document.getElementById('resTroco');

console.log(inputValor);
console.log(btnCalcular);

class Parquimetro {

    calcular(valorInserido) {
        let tempo = 0;
        let troco = 0;

        if (valorInserido >= 3.00) {
            tempo = 120;
            troco = valorInserido - 3.00;
        } 

        else if (valorInserido >= 1.75) {
            tempo = 60;
            troco = valorInserido - 1.75;
        }

        else if (valorInserido >= 1.00) {
            tempo = 30;
            troco = valorInserido - 1.00;
        }

        else {
            return "Valor Insuficiente"
        }

        return  {
            tempo: tempo, 
            troco: troco.toFixed(2)
        };
    
    }
}

btnCalcular.addEventListener('click', () => {
    const valor = parseFloat(inputValor.value);
    const paq = new Parquimetro();
    const resultado = paq.calcular(valor);

    if (typeof resultado === "string") {
        displayTempo.innerText = resultado;
        displayTroco.innerText = "---"
    }
    else {
        displayTempo.innerText = resultado.tempo + "min";
        displayTroco.innerText = "R$ " + resultado.troco;
    }
})