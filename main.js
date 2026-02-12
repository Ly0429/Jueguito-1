let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;

function verificar() {
    let numeroUsuario = Number(document.getElementById("numero").value);
    let diferencia = Math.abs(numeroUsuario - numeroSecreto);
    intentos++;

    let mensaje = "";

    if (numeroUsuario === numeroSecreto) {
        mensaje = "🎉 ¡Correcto! Lo lograste en " + intentos + " intentos.";
    } 
    else if (diferencia >= 20) {
        mensaje = "🥶 Muy frío...";
    } 
    else if (diferencia >= 15) {
        mensaje = "❄️ Frío...";
    } 
    else if (diferencia >= 5) {
        mensaje = "🌡️ Tibio...";
    } 
    else {
        mensaje = "🔥 ¡Caliente!";
    }

    document.getElementById("mensaje").textContent = mensaje;
}
