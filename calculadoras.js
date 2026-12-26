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
