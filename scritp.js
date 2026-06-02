let contador = 0;
const cambio = document.getElementById('contador');
const boton = document.getElementById('incrementar');
const boton1 = document.getElementById('decrementar');

function sumarContador() {
    boton.addEventListener('click', function () {
        contador++;
        cambio.textContent = contador;
        cambiarColor();
    })
}

function restarContador() {
    boton1.addEventListener('click', function () {
        contador--;
        cambio.textContent = contador;
        cambiarColor();
    })
}

function cambiarColor(){
    if(contador <= 10){
        cambio.style.color = "white";
    } else {
        cambio.style.color = "red";
    }
}
sumarContador();
restarContador();
cambiarColor();
