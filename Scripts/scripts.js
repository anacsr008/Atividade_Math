function calcular() {
    const preco = parseFloat(document.getElementById('preco'). value);
    const TaxaPorcentagem= parseFloat(document.getElementById('taxa'). value);
    const desconto= parseFloat(document.getElementById('desconto'). value);

    const ValorTaxa = preco * (TaxaPorcentagem/100);
    const lucroBruto =( preco- desconto) - ValorTaxa;


    const lucroArredondado = Math.ceil (lucroBruto);

    document.getElementById ('out-taxa').innerText = 'R$'+ ValorTaxa.toFixed(2);
    document.getElementById ('out-desconto').innerText = 'R$'+ desconto.toFixed(2);

    valorFinal = document.getElementById('out-lucro');
    valorFinal.innerText="R$" + lucroArredondado.toFixed(2);
 
    if (lucroArredondado < 50) {
        valorFinal.style.color = "red";
    } else {
        valorFinal.style.color = "green";
    }

    document.getElementById ('resultado').classList.remove ('hidden');


}
