//Função construtora de qualque computador
function Computador(cpu, gpu, ram, ssd) {
    this.cpu = cpu;
    this.gpu = gpu;
    this.ram = ram;
    let _ssd = ssd;

    this.getSsd = function() {
        return `A quantidade de armazenamento do seu SSD é de ${_ssd}GB`;
    }

    this.setSsd = function(novoSsd) {
        if (typeof novoSsd === "number") {
            console.log(`Novo SSD de ${novoSsd}`);
            _ssd = novoSsd;
        }
    }
    this.power = function () {
        console.log('Computador ligado');
    }
    this.poweroff = function () {
        console.log('Computador desligado');
    }
}

function Notebook(cpu, gpu, ram, ssd, portatil, marca, carregador) {
    Computador.call(this, cpu, gpu, ram, ssd);
    this.marca = marca;
    this.potenciaCarregador = carregador;
    this.ehPortatil = portatil;
}

function Desktop(cpu, gpu, ram, ssd, hd, montadora, fonte) {
    Computador.call(this, cpu, gpu, ram, ssd);
    this.montadora = montadora;
    this.hd = hd;
    this.potenciaFonte = fonte;
    this.aumentarArmazenamento = function(aumentoDeArmazenamento) {
        const antigoHd = this.hd
        const novoHd = antigoHd + aumentoDeArmazenamento;
        console.log(`O Hd aumentou seu armazenamento passando de ${antigoHd}GB para ${novoHd}GB`);
        this.hd = novoHd;
    }
}

const notebook1 = new Notebook("Ryzen 5", "rx 6600xt", 8, 240, true, "Positivo", 5);
const desktop1 = new Desktop("Intel i5", "rtx 4060", 16, 580, 2000, "Pichau", 500);

desktop1.power();
console.log(desktop1.getSsd());
desktop1.setSsd(1000);
console.log(desktop1.getSsd());
desktop1.aumentarArmazenamento(250);
desktop1.poweroff();

console.log(notebook1)
console.log(desktop1)