document.addEventListener("DOMContentLoaded", () => {

    const botonGuardar = document.getElementById("guardarBtn");
    const tabla = document.querySelector("tbody");
    function actualizarTipoEvaluacion() {

    const ejercicio =
        document.querySelectorAll("select")[1].value;

    const seccionGoals =
        document.getElementById("seccionGoals");

    const seccionOSATS =
        document.getElementById("seccionOSATS");

if (ejercicio.startsWith("PSQ")) {

        seccionGoals.style.display = "block";
        seccionOSATS.style.display = "none";

    } else {

        seccionGoals.style.display = "none";
        seccionOSATS.style.display = "block";

    }
}
document.querySelectorAll("select")[1]
    .addEventListener("change", actualizarTipoEvaluacion);

    function actualizarGoals() {

    const goal1 =
        Number(document.getElementById("goal1").value) || 0;

    const goal2 =
        Number(document.getElementById("goal2").value) || 0;

    const goal3 =
        Number(document.getElementById("goal3").value) || 0;

    const goal4 =
        Number(document.getElementById("goal4").value) || 0;

    const goal5 =
        Number(document.getElementById("goal5").value) || 0;

    const total =
        goal1 + goal2 + goal3 + goal4 + goal5;

    document.getElementById("goalsTotal").textContent =
        "GOALS TOTAL: " + total + "/25";
}
function actualizarOSATS() {

    const osats1 =
        Number(document.getElementById("osats1").value) || 0;

    const osats2 =
        Number(document.getElementById("osats2").value) || 0;

    const osats3 =
        Number(document.getElementById("osats3").value) || 0;

    const osats4 =
        Number(document.getElementById("osats4").value) || 0;

    const osats5 =
        Number(document.getElementById("osats5").value) || 0;

    const osats6 =
        Number(document.getElementById("osats6").value) || 0;

    const osats7 =
        Number(document.getElementById("osats7").value) || 0;

    const total =
        osats1 + osats2 + osats3 +
        osats4 + osats5 + osats6 + osats7;

    document.getElementById("osatsTotal").textContent =
        "OSATS TOTAL: " + total + "/35";
}

document.getElementById("goal1").addEventListener("input", actualizarGoals);
document.getElementById("goal2").addEventListener("input", actualizarGoals);
document.getElementById("goal3").addEventListener("input", actualizarGoals);
document.getElementById("goal4").addEventListener("input", actualizarGoals);
document.getElementById("goal5").addEventListener("input", actualizarGoals);

document.getElementById("osats1").addEventListener("input", actualizarOSATS);
document.getElementById("osats2").addEventListener("input", actualizarOSATS);
document.getElementById("osats3").addEventListener("input", actualizarOSATS);
document.getElementById("osats4").addEventListener("input", actualizarOSATS);
document.getElementById("osats5").addEventListener("input", actualizarOSATS);
document.getElementById("osats6").addEventListener("input", actualizarOSATS);
document.getElementById("osats7").addEventListener("input", actualizarOSATS);

actualizarTipoEvaluacion();

    function cargarSesiones() {

        const sesiones =
            JSON.parse(localStorage.getItem("sesiones")) || [];

        const filtro =
          document.getElementById("filtroResidente")?.value
          ?.toLowerCase() || "";

        const sesionesFiltradas = sesiones.filter(sesion =>
            sesion.residente
              .toLowerCase()
              .includes(filtro)
        );  

        tabla.innerHTML = "";

        sesionesFiltradas.forEach((sesion) => {

            const fila = document.createElement("tr");

            fila.innerHTML = `
         <td>${sesion.fecha}</td>
         <td>${sesion.residente}</td>
         <td>${sesion.anio || "-"}</td>
         <td>${sesion.instructor || "-"}</td>
         <td>${sesion.ejercicio}</td>
         <td>${sesion.intentos || "-"}</td>
         <td>${sesion.mejorTiempo || "-"}</td>
         <td>${sesion.promedio || "-"}</td>
         <td>${sesion.goals}</td>
         <td>${sesion.estado || "-"}</td>
         <td>${sesion.debriefing || "-"}</td>
         `;

            tabla.appendChild(fila);

        });

        const tarjetaSesiones =
    document.getElementById("totalSesiones");

tarjetaSesiones.textContent = 
      sesionesFiltradas.length;
const objetivos =
     sesionesFiltradas.filter(s =>;
    
    if (!s.estado) return false;

        return s.estado.includes("Competente");

    }).length;

document.getElementById(
    "objetivosAlcanzados"
).textContent = objetivos;

const sesionesOSATS =  sesionesFiltradas.filter(
    s.goals &&
    s.goals.startsWith("OSATS")
);

let promedioOSATS = 0;

if (sesionesOSATS.length > 0) {

    const suma = sesionesOSATS.reduce((acc, sesion) => {

        const valor =
            parseInt(
                sesion.goals
                    .replace("OSATS ", "")
                    .split("/")[0]
            );

        return acc + valor;

    }, 0);

    promedioOSATS =
        (suma / sesionesOSATS.length).toFixed(1);
}

document.getElementById("osatsPromedio")
    .textContent = promedioOSATS;

const sesionesGOALS = sesionesFiltradas.filter(s =>
    s.goals &&
    s.goals.startsWith("GOALS")
);

let promedioGOALS = 0;

if (sesionesGOALS.length > 0) {

    const suma = sesionesGOALS.reduce((acc, sesion) => {

        const valor =
            parseInt(
                sesion.goals
                    .replace("GOALS ", "")
                    .split("/")[0]
            );

        return acc + valor;

    }, 0);

    promedioGOALS =
        (suma / sesionesGOALS.length).toFixed(1);
}

document.getElementById("goalsPromedio")
    .textContent = promedioGOALS;

        const tarjetaMejorTiempo = sesionesFiltradas
    document.getElementById("mejorTiempoGlobal");

function convertirATotalSegundos(texto) {

    if (!texto || texto === "-") return null;

    texto = String(texto);

    if (String(texto).includes(":")) {

        const partes = texto.split(":");

        return (
            parseInt(partes[0]) * 60 +
            parseInt(partes[1])
        );

    }

    return Number(texto);

}

const tiemposValidos = sesiones
    .map(s => convertirATotalSegundos(s.mejorTiempo))
    .filter(t => t !== null && !isNaN(t));

if (tiemposValidos.length > 0) {

    const mejor = Math.min(...tiemposValidos);

const minutos = Math.floor(mejor / 60);
const segundos = mejor % 60;

tarjetaMejorTiempo.textContent =
    String(minutos).padStart(2,"0")
    + ":"
    + String(segundos).padStart(2,"0");

} else {

    tarjetaMejorTiempo.textContent = "-";

}

        if (sesiones.length === 0) {

            tabla.innerHTML = `
                <tr>
                    <td>Sin datos</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                </tr>
            `;
        }
    }

    cargarSesiones();
    document
    .getElementById("filtroResidente")
    .addEventListener("input", cargarSesiones);

    botonGuardar.addEventListener("click", () => {
        
        alert("Entré al botón");

        const residente =
            document.getElementById("residente").value;
        
        const anio =
            document.querySelectorAll("select")[0].value;

        const instructor =
            document.getElementById("instructor").value;
        
            const fecha =
            document.querySelector("input[type='date']").value;

        const ejercicio =
            document.querySelectorAll("select")[1].value;

        function convertirASegundos(tiempo) {

    if (!tiempo) return 0;

    const partes = tiempo.split(":");

    if (partes.length !== 2) return 0;

    const minutos = parseInt(partes[0]);
    const segundos = parseInt(partes[1]);

    return (minutos * 60) + segundos;

}

const tiempos = [

convertirASegundos(document.getElementById("rep1").value),
convertirASegundos(document.getElementById("rep2").value),
convertirASegundos(document.getElementById("rep3").value),
convertirASegundos(document.getElementById("rep4").value),
convertirASegundos(document.getElementById("rep5").value),
convertirASegundos(document.getElementById("rep6").value),
convertirASegundos(document.getElementById("rep7").value),
convertirASegundos(document.getElementById("rep8").value)

].filter(t => t > 0);

function convertirAMMSS(segundos) {

    const minutos = Math.floor(segundos / 60);
    const restoSegundos = segundos % 60;

    return (
        String(minutos).padStart(2, "0") +
        ":" +
        String(restoSegundos).padStart(2, "0")
    );
}

const mejorTiempo =
    tiempos.length > 0
    ? convertirAMMSS(Math.min(...tiempos))
    : "-";


const intentos = tiempos.length;

const promedio =
    tiempos.length > 0
    ? convertirAMMSS(
        Math.round(
            tiempos.reduce((a,b)=>a+b,0) / tiempos.length
        )
      )
    : "-";

    const goal1 =
    Number(document.getElementById("goal1").value) || 0;

const goal2 =
    Number(document.getElementById("goal2").value) || 0;

const goal3 =
    Number(document.getElementById("goal3").value) || 0;

const goal4 =
    Number(document.getElementById("goal4").value) || 0;

const goal5 =
    Number(document.getElementById("goal5").value) || 0;

const goalsTotal =
    goal1 + goal2 + goal3 + goal4 + goal5;

    const osats1 =
    Number(document.getElementById("osats1").value) || 0;

const osats2 =
    Number(document.getElementById("osats2").value) || 0;

const osats3 =
    Number(document.getElementById("osats3").value) || 0;

const osats4 =
    Number(document.getElementById("osats4").value) || 0;

const osats5 =
    Number(document.getElementById("osats5").value) || 0;

const osats6 =
    Number(document.getElementById("osats6").value) || 0;

const osats7 =
    Number(document.getElementById("osats7").value) || 0;

const osatsTotal =
    osats1 + osats2 + osats3 +
    osats4 + osats5 + osats6 + osats7;   

let resultadoEvaluacion;

if (ejercicio.startsWith("PSQ")) {

    resultadoEvaluacion =
        "GOALS " + goalsTotal + "/25";

} else {

    resultadoEvaluacion =
        "OSATS " + osatsTotal + "/35";

}
let estado;

if (
    ejercicio.startsWith("PSQ") &&
    goalsTotal >= 20
) {

    estado = "✅ Competente";

} else if (
    !ejercicio.startsWith("PSQ") &&
    osatsTotal >= 28
) {

    estado = "✅ Competente";

} else {

    estado = "🟡 En progreso";

}

const debriefing =
    document.getElementById("debriefing").value;

const nuevaSesion = {
    fecha: fecha,
    residente: residente,
    anio: anio,
    instructor: instructor,
    ejercicio: ejercicio,
    intentos: intentos,
    mejorTiempo: mejorTiempo,
    promedio: promedio,
    goals: resultadoEvaluacion,
    estado: estado,
    debriefing: debriefing,
};

alert(JSON.stringify(nuevaSesion));

        const sesiones =
            JSON.parse(localStorage.getItem("sesiones")) || [];

        sesiones.push(nuevaSesion);

        localStorage.setItem(
            "sesiones",
            JSON.stringify(sesiones)
        );

        cargarSesiones();

        alert("Sesión guardada correctamente");

    });

});
