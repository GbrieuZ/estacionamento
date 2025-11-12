
const tempo1 = 30;
const tempo2 = 60;
const tempo3 = 120;


class Calculos {
    #real
    constructor(){
        this.#real = 0;
    }


    calcular(){

        if (this.#real < 1 || isNaN(this.#real)) {
            return "Valor insuficiente";
        }else if (this.#real == 1) {
            return `${tempo1} Minutos`           
        }else if (this.#real <= 1.75 && this.#real > 1) {
            return `${tempo2} Minutos`; 
        }else if (this.#real > 1.75 && this.#real <= 3) {
            return `${tempo3} Minutos`;      
        }else {
            const troco =  this.#real - 3.00;
            return `${tempo3} Minutos (Troco: R$ ${troco.toFixed(2)})`;
        }
        }
    
        get real(){
            return this.#real;
    }
    

    entrada(){
        const minutosDigitados = parseFloat(document.getElementById("valor").value);
        this.#real = minutosDigitados;
    }
}
const aplicar = new Calculos()
function inicializar(){
    aplicar.entrada()
    const resultado = aplicar.calcular()
    document.getElementById("resultado").innerHTML = resultado
}

