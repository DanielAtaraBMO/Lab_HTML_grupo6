let contador = 0;
const cambio = document.getElementById('contador');
const boton = document.getElementById('incrementar');
const boton1 = document.getElementById('decrementar');

function sumarContador() {
    boton.addEventListener('click', function () {
        contador++;
        cambio.textContent = contador;
    })
}

function restarContador() {
    boton1.addEventListener('click', function () {
        contador--;
        cambio.textContent = contador;
    })
}

function cambiarColor(){
    if(contador <= 10){
        cambio.style.color = "blue";
    } else {
        cambio.style.color = "white";
    }
}
sumarContador();
restarContador();
cambiarColor();
