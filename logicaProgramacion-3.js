let n = Number(prompt("Ingresa un número"))

if (Number.isNaN(n)) {
  console.log("No ingresaste un número válido");
}

function factorial(n){
    if(n==0 || n== 1){
        return 1;
    }
    else{
        let acumulador = 1
        for(let i =2; i<= n; i++)
        {
            acumulador = acumulador * i;
        }
        return acumulador;
    }
}

console.log(factorial(n));