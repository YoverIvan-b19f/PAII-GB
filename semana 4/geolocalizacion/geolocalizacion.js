const botonUbicacion = document.getElementById("btn-ubicacion");
const parrafoUbicacion = document.getElementById("ubicacion");

botonUbicacion.addEventListener("click", () => {
    if (!("geolocation" in navigator)) {
        parrafoUbicacion.textContent = "El navegador no admite la API de geolocalización.";
        return;
    }

    parrafoUbicacion.textContent = "Obteniendo ubicación...";

    navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
            parrafoUbicacion.replaceChildren();

            const datos = [
                ["Latitud", `${coords.latitude}°`],
                ["Longitud", `${coords.longitude}°`],
                ["Altitud", coords.altitude === null ? "No disponible" : `${coords.altitude} m`],
                ["Precisión", `${coords.accuracy} m`]
            ];

            datos.forEach(([etiqueta, valor], indice) => {
                if (indice > 0) {
                    parrafoUbicacion.appendChild(document.createElement("br"));
                }

                const negrita = document.createElement("strong");
                negrita.textContent = `${etiqueta}: `;
                parrafoUbicacion.append(negrita, document.createTextNode(valor));
            });
        },
        (error) => {
            const mensajes = {
                1: "Se denegó el permiso para acceder a la ubicación.",
                2: "No se pudo determinar la ubicación.",
                3: "La solicitud de ubicación agotó el tiempo de espera."
            };

            parrafoUbicacion.textContent =
                mensajes[error.code] || "Falló la solicitud de ubicación.";
        }
    );
});