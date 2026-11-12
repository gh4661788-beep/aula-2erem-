
//converso de temperatura
 function celsiusparafahrenheit(celsius){
    return celsius*1.8 + 32;
 }
 function celsiusparakelvin(celsius){
    return celsius + 273.15;
 }
 function convertertemperatura(celsius){
    return{
        celsius:celsius,
        fahrenheit:celsiusparafahrenheit,
        kelvin:celsiusparakelvin(celsius)
    };
 }
 let temperatura=Number(prompt("digite a temperatura em celsius"))
 let resultadocelsius = convertertemperatura(temperatura)

 console.log("celsius:",resultado.celsius)
 console.log("fahrenheit:",resultado.fahrenheit)
 console.log("kevin:",resultado,kelvin)