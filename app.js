mapboxgl.accessToken = 'TU_TOKEN_MAPBOX';

const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/dark-v11',
    center: [-70.6693, -33.4489],
    zoom: 12
});

// Usuario
new mapboxgl.Marker({ color: 'blue' })
    .setLngLat([-70.6693, -33.4489])
    .addTo(map);

// Conductor
let driverMarker = new mapboxgl.Marker({ color: 'green' });

// Conductores
const conductores = [
    { nombre: "Carlos Pérez", auto: "Toyota Yaris", rating: 4.9, estilo: "Seguro 🚗" },
    { nombre: "Ana López", auto: "Hyundai Accent", rating: 4.7, estilo: "Chill 🎶" }
];

// IA
function calcularViaje() {
    const precio = Math.floor(Math.random() * 4000) + 3000;
    const tiempo = Math.floor(Math.random() * 10) + 5;
    let sugerencia = precio > 5000 ? "Alta demanda ⏳" : "Ruta optimizada 🚀";
    return { precio, tiempo, sugerencia };
}

// Solicitar
function solicitarViaje() {
    const destino = document.getElementById("destination").value;
    if (!destino) return alert("Ingresa destino");

    const d = calcularViaje();

    document.getElementById("price").innerText = `💰 $${d.precio}`;
    document.getElementById("time").innerText = `⏱ ${d.tiempo} min`;
    document.getElementById("aiSuggestion").innerText = `🧠 ${d.sugerencia}`;

    mostrarConductor();
}

// Conductor
function mostrarConductor() {
    const d = conductores[Math.floor(Math.random() * conductores.length)];

    document.getElementById("driverName").innerText = d.nombre;
    document.getElementById("car").innerText = d.auto;
    document.getElementById("rating").innerText = `⭐ ${d.rating}`;
    document.getElementById("style").innerText = d.estilo;

    document.getElementById("driverCard").classList.remove("hidden");

    const lng = -70.66 + (Math.random() * 0.02 - 0.01);
    const lat = -33.44 + (Math.random() * 0.02 - 0.01);

    driverMarker.setLngLat([lng, lat]).addTo(map);
}

function cambiarConductor() {
    mostrarConductor();
}

// Viaje
function aceptarViaje() {
    window.guardarViaje(); // Firebase
    document.getElementById("chatBox").classList.remove("hidden");
}

// Seguridad
function sos() {
    alert("🚨 Emergencia enviada");
}

function compartir() {
    alert("📤 Compartiendo viaje");
}

// Chat
function enviarMensaje() {
    const msg = document.getElementById("msg").value;
    if (!msg) return;

    const box = document.getElementById("messages");
    box.innerHTML += `<p><b>Tú:</b> ${msg}</p>`;
    document.getElementById("msg").value = "";

    setTimeout(() => {
        box.innerHTML += `<p><b>Conductor:</b> En camino 🚗</p>`;
    }, 1000);
}