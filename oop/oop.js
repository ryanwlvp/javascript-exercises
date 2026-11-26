class Car {
    constructor(marca, modelo, velocidadeMaxima) {
        this.marca = marca;
        this.modelo = modelo;
        this.velocidadeMaxima = velocidadeMaxima;
        this.velocidadeAtual = 0;
        this.ligado = false;
    }
    ligar() {
        if (this.ligado === true) {
            console.log('O carro já está ligado.');
        }
        this.ligado = true;
    }
    desligar() {
        if (this.velocidadeAtual === 0){
            this.ligado = false;
            console.log(`Carro desligado.`);
        } else {
            console.log(`Você está a ${this.velocidadeAtual}km/h! Primeiro pare o carro para poder desligá-lo.`);
        }
    } 
    acelerar(valor) {
        if (this.ligado === true) {
            this.velocidadeAtual += valor;
            console.log(`Você acelerou e agora está a ${this.velocidadeAtual} km/h!`);
        } else {
            console.log("Ligue o carro para poder acelerá-lo!");
        }
    }
    frear(valor) {
        if (valor > this.velocidadeAtual) {
            valor = this.velocidadeAtual;
        }
        this.velocidadeAtual -= valor;
        console.log(`Após frear, a velocidade caiu de ${this.velocidadeAtual += valor} para ${this.velocidadeAtual -= valor}`);
    }
    status() {
        console.log(`${this.marca} | ${(this.ligado === true) ? "Ligado" : "Desligado"} | ${this.velocidadeAtual} km/h!`);
    }
}

const myCar = new Car('Ferrari', '12Cilindri', 500);


myCar.ligar();
myCar.acelerar(50)
myCar.desligar();
myCar.status();