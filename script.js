function calcularImc (e){

e.preventDefault();

//console.log ('Função acionada')

var peso = document.getElementById('peso').value;
var altura = document.getElementById('altura').value;
var resposta = document.getElementById('resposta');

var resultado = peso / (altura*altura) ;

if (resultado <18.5){

  // alert ('Magreza!');
resposta.innerHTML = '<h2> Magreza. </h2>'

}
else if (resultado >18.6 && resultado <=24.99){

   // alert ('Peso Normal');
    resposta.innerHTML = '<h2> Peso Normal. </h2>'

}

else if (resultado >24.99 && resultado <=29.99){

    //alert (' Sobre Peso');
    resposta.innerHTML = '<h2> Sobre peso. </h2>'

}


else if (resultado >29.99 && resultado <=34.99){
    //alert ('Obesidade I');

    resposta.innerHTML = '<h2> Obesidade I </h2>'

}
else if (resultado >34.99 && resultado <=39.99){

    //alert ('Obesidade II');

    resposta.innerHTML = '<h2> Obesidade II </h2>'

}

else {

    //alert ('obesidade III');
resposta.innerHTML = '<h2> Obesidade III </h2>'
}

}















