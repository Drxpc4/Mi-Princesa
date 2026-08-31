/* =========================================
   CAMBIAR DE SECCIÓN
========================================= */

function irA(id) {

    const pantallas = document.querySelectorAll(".pantalla");

    pantallas.forEach(pantalla => {
        pantalla.classList.remove("activa");
    });

    const destino = document.getElementById(id);

    destino.classList.add("activa");

    destino.scrollTop = 0;

    window.scrollTo(0, 0);

}


/* =========================================
   BOTÓN "NO" ESCAPADIZO
========================================= */

function moverBotonNo() {

    const btnNo = document.getElementById("btn-no");

    if (!btnNo) return;

    btnNo.style.position = "fixed";

    const padding = 20;

    const anchoMax = window.innerWidth - btnNo.offsetWidth - padding;
    const altoMax = window.innerHeight - btnNo.offsetHeight - padding;

    const posX = Math.max(padding, Math.floor(Math.random() * anchoMax));
    const posY = Math.max(padding, Math.floor(Math.random() * altoMax));

    btnNo.style.left = posX + "px";
    btnNo.style.top = posY + "px";

}


/* =========================================
   CONTADOR DE LA RELACIÓN
========================================= */

let intervaloContador = null;

function aceptar() {

    /*
        AQUÍ está lo importante.

        La fecha NO está escrita manualmente.

        Se guarda exactamente el momento en que Sharon
        presiona "Sí".
    */

    const fechaAceptacion = new Date().getTime();

    /*
        Guardamos la fecha en el navegador.

        Así, si vuelve a abrir la página desde el mismo
        navegador/dispositivo, el contador continúa.
    */

    localStorage.setItem(
        "fechaAceptacionSharon",
        fechaAceptacion
    );

    crearCorazones();

    setTimeout(() => {

        irA("final");

        iniciarContador();

    }, 1200);

}


/* =========================================
   INICIAR CONTADOR
========================================= */

function iniciarContador() {

    const fechaGuardada =
        localStorage.getItem("fechaAceptacionSharon");

    if (!fechaGuardada) {
        return;
    }

    const inicio = parseInt(fechaGuardada);

    actualizarContador(inicio);

    if (intervaloContador) {
        clearInterval(intervaloContador);
    }

    intervaloContador = setInterval(() => {

        actualizarContador(inicio);

    }, 1000);

}


/* =========================================
   ACTUALIZAR CONTADOR
========================================= */

function actualizarContador(inicio) {

    const ahora = new Date().getTime();

    let diferencia = ahora - inicio;

    if (diferencia < 0) {
        diferencia = 0;
    }

    const segundo = 1000;
    const minuto = segundo * 60;
    const hora = minuto * 60;
    const dia = hora * 24;

    const dias = Math.floor(diferencia / dia);

    const horas = Math.floor(
        (diferencia % dia) / hora
    );

    const minutos = Math.floor(
        (diferencia % hora) / minuto
    );

    const segundos = Math.floor(
        (diferencia % minuto) / segundo
    );


    document.getElementById("dias").textContent = dias;

    document.getElementById("horas").textContent =
        horas.toString().padStart(2, "0");

    document.getElementById("minutos").textContent =
        minutos.toString().padStart(2, "0");

    document.getElementById("segundos").textContent =
        segundos.toString().padStart(2, "0");

}


/* =========================================
   CORAZONES
========================================= */

function crearCorazones() {

    const contenedor =
        document.getElementById("corazones");

    for (let i = 0; i < 35; i++) {

        const corazon =
            document.createElement("div");

        corazon.classList.add("corazon");

        corazon.textContent = "♥";

        corazon.style.left =
            Math.random() * 100 + "vw";

        corazon.style.bottom = "-30px";

        corazon.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        corazon.style.fontSize =
            (12 + Math.random() * 25) + "px";

        contenedor.appendChild(corazon);

        setTimeout(() => {

            corazon.remove();

        }, 6000);

    }

}


/* =========================================
   COMPROBAR SI YA HABÍA DICHO QUE SÍ
========================================= */

window.addEventListener("load", () => {

    const fechaGuardada =
        localStorage.getItem("fechaAceptacionSharon");

    /*
        Si ya había aceptado anteriormente,
        podemos seguir mostrando el contador.
    */

    if (fechaGuardada) {

        iniciarContador();

    }

});