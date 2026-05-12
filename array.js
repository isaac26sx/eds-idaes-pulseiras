// Crie um array idades 16, 22, 18, 17, 30, 45, 15
// crie um sistema que liste as idades bloqueie entrada de menor de idade, de puseira azul para
// maiores de 18 até 21 anos e pulseira VIP dourada para os outros.

// Array de idades
const idades = [16, 22, 18, 17, 30, 45, 15];

// Função para processar entrada e pulseiras
function processarEntrada(idades) {
    idades.forEach((idade) => {
        if (idade < 18) {
            console.log(`Idade ${idade}: Entrada bloqueada (menor de idade)`);
        } else if (idade >= 18 && idade <= 21) {
            console.log(`Idade ${idade}: Pulseira azul`);
        } else {
            console.log(`Idade ${idade}: Pulseira VIP dourada`);
        }
    });
}

// Executar a função
processarEntrada(idades);