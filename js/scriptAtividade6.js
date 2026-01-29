function calcular(){
    const valor1 = document.getElementById('real').value;
    const valor3 = document.getElementById('cotacao').value;

    let valor = (valor1 / valor3);

    alert ("O valor resultante é "+valor);
}