function irAPagina(url) {
    window.location.href = url;
}

function mostrarContacto() {
    alert("Para consultas comunicate con la UCC:\nEmail: info@ucc.edu.ar\nTelefono: (0351) 493-8000\nHorario: lunes a viernes de 8:00 a 20:00 hs.");
}

function volverInicio() {
    window.location.href = "parcial-1.html";
}

function irMapa() {
    window.location.href = "parcial-2.html";
}

function irGuia() {
    window.location.href = "parcial-3.html";
}

function irApps() {
    window.location.href = "parcial-4.html";
}

function abrirGoogleMaps() {
    var confirmar = confirm("Vas a abrir Google Maps para ver la ubicacion de la UCC. Continuar?");
    if (confirmar) {
        window.location.href = "https://maps.app.goo.gl/Hmktmtcry8TYy2be6";
    }
}

function abrirEnlace(url, nombre) {
    var confirmar = confirm("Vas a ir al sitio de " + nombre + ". Continuar?");
    if (confirmar) {
        window.location.href = url;
    }
}