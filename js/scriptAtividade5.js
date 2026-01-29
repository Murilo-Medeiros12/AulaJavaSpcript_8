function calcular() {
    const valor1 = document.getElementById('nt1').value;
    const valor2 = document.getElementById('nt2').value;
    const valor3 = document.getElementById('nt3').value;

    let valor = (parseInt(valor1) + parseInt(valor2) + parseInt(valor3)) / 3;

    alert(valor);
}