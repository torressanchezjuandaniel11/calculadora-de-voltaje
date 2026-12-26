function formato(numero) {
    return Number(numero.toFixed(6)).toString();
}

function mostrarResultado(titulo, pasos, resultado, unidad) {
    const contenedor = document.getElementById("resultado");

    contenedor.innerHTML = `
        <div class="resultado-tarjeta">
            <h3>${titulo}</h3>

            <div class="procedimiento">
                <h4>Procedimiento paso a paso</h4>

                ${pasos.map((paso, indice) => `
                    <div class="paso">
                        <strong>Paso ${indice + 1}</strong>
                        <p>${paso}</p>
                    </div>
                `).join("")}
            </div>

            <div class="resultado-final">
                <span>RESULTADO FINAL</span>
                <h2>${resultado} ${unidad}</h2>
            </div>
        </div>
    `;

    contenedor.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

function obtenerValor(id) {
    return Number(document.getElementById(id).value);
}

function calcularOhm() {
    const tipo = document.getElementById("tipoOhm").value;

    const voltaje = obtenerValor("voltaje");
    const corriente = obtenerValor("corriente");
    const resistencia = obtenerValor("resistencia");

    let pasos = [];
    let resultado;
    let titulo;
    let unidad;

    if (tipo === "voltaje") {
        if (!Number.isFinite(corriente) || !Number.isFinite(resistencia) ||
            corriente < 0 || resistencia <= 0) {
            return alert("Introduce una corriente válida y una resistencia mayor que cero.");
        }

        titulo = "Cálculo de voltaje";
        unidad = "V";

        resultado = corriente * resistencia;

        pasos = [
            "Identificamos los datos: I = " + formato(corriente) +
            " A y R = " + formato(resistencia) + " Ω.",
            "Seleccionamos la fórmula: V = I × R.",
            "Sustituimos: V = " + formato(corriente) +
            " × " + formato(resistencia) + ".",
            "Multiplicamos los valores."
        ];
    }

    else if (tipo === "corriente") {
        if (!Number.isFinite(voltaje) || !Number.isFinite(resistencia) ||
            voltaje < 0 || resistencia <= 0) {
            return alert("Introduce un voltaje válido y una resistencia mayor que cero.");
        }

        titulo = "Cálculo de corriente";
        unidad = "A";

        resultado = voltaje / resistencia;

        pasos = [
            "Identificamos: V = " + formato(voltaje) +
            " V y R = " + formato(resistencia) + " Ω.",
            "Seleccionamos: I = V / R.",
            "Sustituimos: I = " + formato(voltaje) +
            " / " + formato(resistencia) + ".",
            "Dividimos el voltaje entre la resistencia."
        ];
    }

    else if (tipo === "resistencia") {
        if (!Number.isFinite(voltaje) || !Number.isFinite(corriente) ||
            voltaje < 0 || corriente <= 0) {
            return alert("Introduce un voltaje válido y una corriente mayor que cero.");
        }

        titulo = "Cálculo de resistencia";
        unidad = "Ω";

        resultado = voltaje / corriente;

        pasos = [
            "Identificamos: V = " + formato(voltaje) +
            " V e I = " + formato(corriente) + " A.",
            "Seleccionamos: R = V / I.",
            "Sustituimos: R = " + formato(voltaje) +
            " / " + formato(corriente) + ".",
            "Dividimos el voltaje entre la corriente."
        ];
    }

    if (!Number.isFinite(resultado)) {
        return alert("No fue posible realizar el cálculo.");
    }

    pasos.push("Resultado: " + formato(resultado) + " " + unidad + ".");

    mostrarResultado(titulo, pasos, formato(resultado), unidad);
}

function calcularPotencia() {
    const voltaje = obtenerValor("potVoltaje");
    const corriente = obtenerValor("potCorriente");

    if (!Number.isFinite(voltaje) || !Number.isFinite(corriente) ||
        voltaje < 0 || corriente < 0) {
        return alert("Introduce valores válidos para voltaje y corriente.");
    }

    const potencia = voltaje * corriente;

    const pasos = [
        "Identificamos: V = " + formato(voltaje) +
        " V e I = " + formato(corriente) + " A.",
        "Fórmula de potencia: P = V × I.",
        "Sustituimos: P = " + formato(voltaje) +
        " × " + formato(corriente) + ".",
        "Multiplicamos ambos valores.",
        "Obtenemos: P = " + formato(potencia) + " W."
    ];

    mostrarResultado(
        "Cálculo de potencia eléctrica",
        pasos,
        formato(potencia),
        "W"
    );
}

function obtenerResistencias(id) {
    const texto = document.getElementById(id).value.trim();

    if (!texto) return null;

    const valores = texto.split(",").map(valor => Number(valor.trim()));

    if (
        valores.length < 2 ||
        valores.some(valor => !Number.isFinite(valor) || valor <= 0)
    ) {
        return null;
    }

    return valores;
}

function calcularSerie() {
    const resistencias = obtenerResistencias("serieValores");

    if (!resistencias) {
        return alert("Introduce al menos dos resistencias positivas separadas por comas.");
    }

    const suma = resistencias.reduce((total, valor) => total + valor, 0);

    const formula = resistencias.map((_, indice) =>
        "R" + (indice + 1)
    ).join(" + ");

    const sustitucion = resistencias.map(formato).join(" + ");

    const pasos = [
        "Identificamos las resistencias: " +
        resistencias.map((valor, i) =>
            "R" + (i + 1) + " = " + formato(valor) + " Ω"
        ).join(", ") + ".",
        "En serie, la resistencia total es la suma de todas las resistencias.",
        "Fórmula: RT = " + formula + ".",
        "Sustituimos: RT = " + sustitucion + ".",
        "Sumamos los valores para obtener la resistencia equivalente."
    ];

    mostrarResultado(
        "Resistencias conectadas en serie",
        pasos,
        formato(suma),
        "Ω"
    );
}

function calcularParalelo() {
    const resistencias = obtenerResistencias("paraleloValores");

    if (!resistencias) {
        return alert("Introduce al menos dos resistencias positivas separadas por comas.");
    }

    const sumaInversos = resistencias.reduce(
        (total, valor) => total + (1 / valor), 0
    );

    const equivalente = 1 / sumaInversos;

    const formula = resistencias.map((_, indice) =>
        "1/R" + (indice + 1)
    ).join(" + ");

    const sustitucion = resistencias.map(valor =>
        "1/" + formato(valor)
    ).join(" + ");

    const pasos = [
        "Identificamos las resistencias: " +
        resistencias.map((valor, i) =>
            "R" + (i + 1) + " = " + formato(valor) + " Ω"
        ).join(", ") + ".",
        "Aplicamos la fórmula de paralelo: 1/RT = " + formula + ".",
        "Sustituimos: 1/RT = " + sustitucion + ".",
        "Sumamos los inversos: 1/RT = " + formato(sumaInversos) + ".",
        "Despejamos RT: RT = 1 / " + formato(sumaInversos) + "."
    ];

    mostrarResultado(
        "Resistencias conectadas en paralelo",
        pasos,
        formato(equivalente),
        "Ω"
    );
}


function calcularMixto() {
    const tipo = document.getElementById("mixtaTipo").value;
    const r1 = Number(document.getElementById("mixtaR1").value);
    const r2 = Number(document.getElementById("mixtaR2").value);
    const r3 = Number(document.getElementById("mixtaR3").value);

    if (
        document.getElementById("mixtaR1").value.trim() === "" ||
        document.getElementById("mixtaR2").value.trim() === "" ||
        document.getElementById("mixtaR3").value.trim() === "" ||
        !Number.isFinite(r1) || !Number.isFinite(r2) ||
        !Number.isFinite(r3) || r1 <= 0 || r2 <= 0 || r3 <= 0
    ) {
        return alert("Introduce tres resistencias mayores que cero.");
    }

    let equivalente;
    let pasos = [];

    pasos.push(
        "Identificamos los valores: R1 = " + formato(r1) +
        " Ω, R2 = " + formato(r2) +
        " Ω y R3 = " + formato(r3) + " Ω."
    );

    if (tipo === "serie-paralelo") {
        pasos.push(
            "Identificamos que R1 y R2 están conectadas en paralelo, mientras que R3 está en serie con ese conjunto."
        );

        pasos.push(
            "Aplicamos la fórmula de paralelo: RP = (R1 × R2) / (R1 + R2)."
        );

        const paralelo = (r1 * r2) / (r1 + r2);

        pasos.push(
            "Sustituimos: RP = (" + formato(r1) + " × " +
            formato(r2) + ") / (" + formato(r1) +
            " + " + formato(r2) + ")."
        );

        pasos.push(
            "Calculamos el paralelo: RP = " + formato(paralelo) + " Ω."
        );

        equivalente = paralelo + r3;

        pasos.push(
            "Sumamos R3 porque está en serie: RT = RP + R3."
        );

        pasos.push(
            "Sustituimos: RT = " + formato(paralelo) +
            " + " + formato(r3) + "."
        );

    } else {
        pasos.push(
            "Identificamos que R1 y R2 están conectadas en serie, y ese conjunto está en paralelo con R3."
        );

        pasos.push(
            "Aplicamos la fórmula de serie: RS = R1 + R2."
        );

        const serie = r1 + r2;

        pasos.push(
            "Sustituimos: RS = " + formato(r1) +
            " + " + formato(r2) + "."
        );

        pasos.push(
            "Calculamos la serie: RS = " + formato(serie) + " Ω."
        );

        pasos.push(
            "Aplicamos paralelo entre RS y R3: RT = (RS × R3) / (RS + R3)."
        );

        equivalente = (serie * r3) / (serie + r3);

        pasos.push(
            "Sustituimos: RT = (" + formato(serie) +
            " × " + formato(r3) + ") / (" +
            formato(serie) + " + " + formato(r3) + ")."
        );
    }

    pasos.push(
        "Resultado final: RT = " + formato(equivalente) + " Ω."
    );

    mostrarResultado(
        "Resolución de circuito mixto",
        pasos,
        formato(equivalente),
        "Ω"
    );
}


const API_ELECTROFORMULAS = "https://electroformulas-api.onrender.com";

const selectorImagen = document.getElementById("imagenCircuito");
const vistaPrevia = document.getElementById("vistaPreviaCircuito");

if (selectorImagen) {
    selectorImagen.addEventListener("change", function () {
        const archivo = this.files[0];

        if (!archivo) return;

        if (archivo.size > 8 * 1024 * 1024) {
            alert("La imagen no debe superar los 8 MB.");
            this.value = "";
            vistaPrevia.hidden = true;
            return;
        }

        vistaPrevia.src = URL.createObjectURL(archivo);
        vistaPrevia.hidden = false;
    });
}

window.analizarImagen = async function () {
    const archivo = selectorImagen.files[0];
    const estado = document.getElementById("estadoAnalisis");
    const boton = document.getElementById("btnAnalizarImagen");
    const contenedor = document.getElementById("componentesDetectados");

    if (!archivo) {
        alert("Primero selecciona una fotografía.");
        return;
    }

    estado.textContent = "Analizando imagen... espera un momento.";
    boton.disabled = true;
    contenedor.innerHTML = "";

    try {
        const datos = new FormData();
        datos.append("imagen", archivo);

        const respuesta = await fetch(
            API_ELECTROFORMULAS + "/analizar",
            {
                method: "POST",
                body: datos
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.detail || "Error al analizar.");
        }

        mostrarComponentesDetectados(resultado);

        estado.textContent = "Análisis recibido. Revisa los valores.";

    } catch (error) {
        estado.textContent = "No se pudo analizar: " + error.message;
    } finally {
        boton.disabled = false;
    }
}

function mostrarComponentesDetectados(datos) {
    const contenedor = document.getElementById("componentesDetectados");

    const componentes = datos.componentes || [];

    if (!componentes.length) {
        contenedor.textContent =
            "No se identificaron componentes. Intenta con otra imagen.";
        return;
    }

    let html = `
        <div class="resultado-tarjeta">
            <h3>Componentes identificados</h3>
            <p>${datos.descripcion || "Revisa los componentes detectados."}</p>
            <div id="listaComponentes">
    `;

    componentes.forEach((componente, indice) => {
        const nombre = componente.nombre || "Componente";
        const valor = componente.valor ?? "";
        const unidad = componente.unidad || "";

        html += `
            <div class="paso">
                <label>${nombre} - ${componente.tipo || "Componente"}</label>
                <input
                    type="text"
                    class="valor-detectado"
                    data-indice="${indice}"
                    value="${valor}"
                >
                <span>${unidad}</span>
                <small>Confianza: ${componente.confianza || "No indicada"}</small>
            </div>
        `;
    });

    html += `
            </div>
            <h4>Conexiones identificadas</h4>
            <pre>${JSON.stringify(datos.conexiones || [], null, 2)}</pre>
            <h4>Datos que necesitan revisión</h4>
            <pre>${JSON.stringify(datos.datos_dudosos || [], null, 2)}</pre>
            <button onclick="confirmarComponentes()">
                Confirmar componentes
            </button>
        </div>
    `;

    contenedor.innerHTML = html;
}

function confirmarComponentes() {
    const valores = document.querySelectorAll(".valor-detectado");

    const componentes = Array.from(valores).map(input => ({
        indice: Number(input.dataset.indice),
        valor: input.value.trim()
    }));

    if (componentes.some(componente => componente.valor === "")) {
        alert("Completa todos los valores antes de confirmar.");
        return;
    }

    alert("Componentes confirmados. El siguiente paso será resolver el circuito.");
    console.log("Componentes confirmados:", componentes);
}

