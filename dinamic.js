    function mostrarSeccion(id) {
        const secciones = document.querySelectorAll("section");
        secciones.forEach(sec => sec.classList.remove("active"));
        document.getElementById(id).classList.add("active");
    }

    function filtrarLugares() {
        const input = document.getElementById("buscador").value.toLowerCase();
        const lugares = document.getElementsByClassName("lugar");

        for (let i = 0; i < lugares.length; i++) {
            let texto = lugares[i].textContent.toLowerCase();
            lugares[i].style.display = texto.includes(input) ? "block" : "none";
        }
    }

const infoData = {
    hotel1: {
        title: "Hotel Sol",
        img: "https://via.placeholder.com/400x200?text=Hotel+Sol",
        text: "Hotel Sol ofrece habitaciones confortables y desayuno incluido."
    },
    hotel2: {
        title: "Hotel Amazonas",
        img: "https://via.placeholder.com/400x200?text=Hotel+Amazonas",
        text: "Hotel Amazonas se encuentra cerca del centro de Tarapoto y tiene piscina."
    },
    hotel3: {
        title: "Hotel Selva",
        img: "https://via.placeholder.com/400x200?text=Hotel+Selva",
        text: "Hotel Selva está rodeado de naturaleza y ofrece tours en la selva."
    },
    ecolodge1: {
        title: "Ecolodge Verde",
        img: "https://via.placeholder.com/400x200?text=Ecolodge+Verde",
        text: "Ecolodge Verde te permite vivir la experiencia de la selva amazónica."
    },
    rural1: {
        title: "Comunidad San Juan",
        img: "https://via.placeholder.com/400x200?text=San+Juan",
        text: "Hospedaje en comunidad rural con experiencias culturales auténticas."
    }
};

function mostrarInfo(tipo) {
    const info = infoData[tipo];
    document.getElementById("info-title").innerText = info.title;
    document.getElementById("info-img").src = info.img;
    document.getElementById("info-text").innerText = info.text;
    document.getElementById("info").style.display = "block";
}

function cerrarInfo() {
    document.getElementById("info").style.display = "none";
}