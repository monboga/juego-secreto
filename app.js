let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = []; // incializamos la lista vacia
let numeroMaximo = 10;



// definimos 2 parametros que recibe esa funcion
// elemento: parte del html donde se puede tener algo
// texto: el contenido del html
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;

    return; // no retorna nada
}

// anatomia de una funcion en javascript
function verificarIntento() {
    // cuerpo de la funcion
    // cada input la buena practica es que debe tener un verificador.
    // en lugar de usar querySelector, para identificadores (id) es getElementById, retorna el objeto, para obtener el valor hacemos:
    // getElementById().value
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);


    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        // cuando se acierta, removemos el disabled
        document.getElementById('reiniciar').removeAttribute('disabled'); // eliminamos el atributo disabled
    } else if (numeroDeUsuario > numeroSecreto) {
        // el usuario no acerto el numero
        asignarTextoElemento('p', 'El numero secreto es menor');
        intentos++;
        limpiarCaja();
    } else {
        asignarTextoElemento('p', 'El numero secreto es mayor');
        intentos++;
        limpiarCaja();
    }

    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    // retorna un numero secreto
    // floor recorta la parte decimal dejando la parte entera
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1; // devolvemos el numero secreto, es decir, nos devuelve un valor.
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // si ya sorteamos todos los numeros?
    if (listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoElemento('p', '¡Ya se sortearon todos los numeros posibles');
    } else {
        // se encuentra en la lista?
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto(); //se llama la funcion asi misma y vuelve a generar un numero aleatorio
        } else {
            // lo guardamos en la lista
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }

}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('p', `Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto(); // una nueva invocacion o llamada a la funcion de generar numero secreto.
    intentos = 1;
}

function reiniciarJuego() {
    // limpiamos la caja.
    limpiarCaja();
    // indicar mensaje de intervalo de numeros.
    // volvemos a generar un numero secreto
    // reiniciamos el contador de intentos a 1
    condicionesIniciales();
    // deshabilitar el boton de nuevo juego.
    document.querySelector('#reiniciar').setAttribute('disabled', true);
}

condicionesIniciales();
