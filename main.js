/* =========================
   CUENTA ATRÁS SEGURA
========================= */

const boda = new Date("2026-11-13T15:00:00+01:00");

function actualizarCuentaAtras() {

    const diasEl = document.getElementById("dias");
    const horasEl = document.getElementById("horas");
    const minutosEl = document.getElementById("minutos");
    const segundosEl = document.getElementById("segundos");

    const ahora = new Date();
    const diff = boda - ahora;

    if (diff <= 0) return;

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diff / (1000 * 60)) % 60);
    const segundos = Math.floor((diff / 1000) % 60);

    if (diasEl) diasEl.textContent = dias;
    if (horasEl) horasEl.textContent = horas;
    if (minutosEl) minutosEl.textContent = minutos;
    if (segundosEl) segundosEl.textContent = segundos;
}

setInterval(actualizarCuentaAtras, 1000);
actualizarCuentaAtras();

const formulario =
document.getElementById("rsvpForm");

if(formulario){

    formulario.addEventListener(
        "submit",
        async function(e){

            e.preventDefault();

            const mensajeEl = document.getElementById("mensaje");

            try{

                const response = await fetch("/asistencia.html", {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: new URLSearchParams(new FormData(this)).toString()
                });

                if(response.ok){
                    mensajeEl.textContent =
                    "¡Gracias! Hemos recibido tu confirmación.";
                    mensajeEl.style.color = "#A67B5B";
                    this.reset();
                } else {
                    mensajeEl.textContent =
                    "Ha ocurrido un error. Por favor, inténtalo de nuevo.";
                    mensajeEl.style.color = "#c0392b";
                }

            }catch(error){

                document.getElementById(
                    "mensaje"
                ).textContent =
                "Ha ocurrido un error. Por favor, inténtalo de nuevo.";
            }

        }
    );
}

console.log("JS cargado correctamente 💍");