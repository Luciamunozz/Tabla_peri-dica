
const data = [
    ["H", "Hidrógeno"], ["He", "Helio"],
    ["Li", "Litio"], ["Be", "Berilio"],
    ["B", "Boro"], ["C", "Carbono"],
    ["N", "Nitrógeno"], ["O", "Oxígeno"],
    ["F", "Flúor"], ["Ne", "Neón"],
    ["Na", "Sodio"], ["Mg", "Magnesio"],
    ["Al", "Aluminio"], ["Si", "Silicio"],
    ["P", "Fósforo"], ["S", "Azufre"],
    ["Cl", "Cloro"], ["Ar", "Argón"],
    ["K", "Potasio"], ["Ca", "Calcio"],
    ["Sc", "Escandio"], ["Ti", "Titanio"],
    ["V", "Vanadio"], ["Cr", "Cromo"],
    ["Mn", "Manganeso"], ["Fe", "Hierro"],
    ["Co", "Cobalto"], ["Ni", "Níquel"],
    ["Cu", "Cobre"], ["Zn", "Zinc"],
    ["Ga", "Galio"], ["Ge", "Germanio"],
    ["As", "Arsénico"], ["Se", "Selenio"],
    ["Br", "Bromo"], ["Kr", "Kriptón"],
    ["Rb", "Rubidio"], ["Sr", "Estroncio"],
    ["Y", "Itrio"], ["Zr", "Circonio"],
    ["Nb", "Niobio"], ["Mo", "Molibdeno"],
    ["Tc", "Tecnecio"], ["Ru", "Rutenio"],
    ["Rh", "Rodio"], ["Pd", "Paladio"],
    ["Ag", "Plata"], ["Cd", "Cadmio"],
    ["In", "Indio"], ["Sn", "Estaño"],
    ["Sb", "Antimonio"], ["Te", "Telurio"],
    ["I", "Yodo"], ["Xe", "Xenón"],
    ["Cs", "Cesio"], ["Ba", "Bario"],
    ["La", "Lantano"], ["Ce", "Cerio"],
    ["Pr", "Praseodimio"], ["Nd", "Neodimio"],
    ["Pm", "Prometio"], ["Sm", "Samario"],
    ["Eu", "Europio"], ["Gd", "Gadolinio"],
    ["Tb", "Terbio"], ["Dy", "Disprosio"],
    ["Ho", "Holmio"], ["Er", "Erbio"],
    ["Tm", "Tulio"], ["Yb", "Iterbio"],
    ["Lu", "Lutecio"], ["Hf", "Hafnio"],
    ["Ta", "Tántalo"], ["W", "Wolframio"],
    ["Re", "Renio"], ["Os", "Osmio"],
    ["Ir", "Iridio"], ["Pt", "Platino"],
    ["Au", "Oro"], ["Hg", "Mercurio"],
    ["Tl", "Talio"], ["Pb", "Plomo"],
    ["Bi", "Bismuto"], ["Po", "Polonio"],
    ["At", "Astato"], ["Rn", "Radón"],
    ["Fr", "Francio"], ["Ra", "Radio"],
    ["Ac", "Actinio"], ["Th", "Torio"],
    ["Pa", "Protactinio"], ["U", "Uranio"],
    ["Np", "Neptunio"], ["Pu", "Plutonio"],
    ["Am", "Americio"], ["Cm", "Curio"],
    ["Bk", "Berkelio"], ["Cf", "Californio"],
    ["Es", "Einstenio"], ["Fm", "Fermio"],
    ["Md", "Mendelevio"], ["No", "Nobelio"],
    ["Lr", "Lawrencio"], ["Rf", "Rutherfordio"],
    ["Db", "Dubnio"], ["Sg", "Seaborgio"],
    ["Bh", "Bohrio"], ["Hs", "Hassio"],
    ["Mt", "Meitnerio"], ["Ds", "Darmstatio"],
    ["Rg", "Roentgenio"], ["Cn", "Copernicio"],
    ["Nh", "Nihonio"], ["Fl", "Flerovio"],
    ["Mc", "Moscovio"], ["Lv", "Livermorio"],
    ["Ts", "Teneso"], ["Og", "Oganesón"]
];

// Posiciones reales de los elementos.
// Cada fila representa un periodo.

const periods = [
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
    [3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 6, 7, 8, 9, 10],
    [11, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 14, 15, 16, 17, 18],
    [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
    [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54],
    [55, 56, 0, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86],
    [87, 88, 0, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118]
];

const lanthanides = [
    57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71
];

const actinides = [
    89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103
];

// Referencias al HTML

const menu = document.getElementById("menu");
const game = document.getElementById("game");
const table = document.getElementById("table");
const modeText = document.getElementById("mode");
const message = document.getElementById("message");

const goodText = document.getElementById("good");
const badText = document.getElementById("bad");
const emptyText = document.getElementById("empty");
const scoreText = document.getElementById("score");

let currentMode = "symbol";

const modeNames = {
    symbol: "Modo: Símbolos",
    name: "Modo: Nombres",
    full: "Modo: Tabla periódica completa"
};

// Seleccionar modo de juego

document.querySelectorAll("[data-mode]").forEach(button => {
    button.addEventListener("click", () => {
        startGame(button.dataset.mode);
    });
});

function startGame(mode) {
    currentMode = mode;

    menu.hidden = true;
    game.hidden = false;

    modeText.textContent = modeNames[mode];

    buildTable();
    resetStats();
}

// Crear la tabla periódica

function buildTable() {
    table.innerHTML = "";

    // Números de los grupos

    for (let group = 1; group <= 18; group++) {
        const label = document.createElement("div");

        label.className = "group";
        label.textContent = group;
        label.style.gridColumn = group;
        label.style.gridRow = 1;

        table.appendChild(label);
    }

    // Elementos de los siete periodos

    periods.forEach((period, row) => {
        period.forEach((atomicNumber, column) => {
            if (atomicNumber !== 0) {
                createElement(
                    atomicNumber,
                    column + 1,
                    row + 2
                );
            }
        });
    });

    // Indicaciones de lantánidos y actínidos

    createSeries("Lantánidos", 3, 7);
    createSeries("Actínidos", 3, 8);

    // Lantánidos

    lanthanides.forEach((number, index) => {
        createElement(number, index + 3, 10);
    });

    // Actínidos

    actinides.forEach((number, index) => {
        createElement(number, index + 3, 11);
    });
}

function createSeries(text, column, row) {
    const label = document.createElement("div");

    label.className = "series";
    label.textContent = text;
    label.style.gridColumn = column;
    label.style.gridRow = row;

    table.appendChild(label);
}

// Crear cada casilla

function createElement(number, column, row) {
    const [symbol, name] = data[number - 1];

    const cell = document.createElement("div");

    cell.className = "element";
    cell.dataset.number = number;
    cell.style.gridColumn = column;
    cell.style.gridRow = row;

    if (currentMode === "full") {

        // MODO COMPLETO:
        // Sin número atómico, nombre ni símbolo.
        // Dos campos totalmente vacíos.

        cell.classList.add("full");

        const symbolInput = createInput("symbol");
        const nameInput = createInput("name");

        cell.appendChild(symbolInput);
        cell.appendChild(nameInput);

    } else {

        // MODOS CON PISTAS

        const atomicNumber = document.createElement("span");
        atomicNumber.className = "number";
        atomicNumber.textContent = number;

        const clue = document.createElement("div");
        clue.className = "clue";

        clue.textContent =
            currentMode === "symbol" ? name : symbol;

        const input = createInput(currentMode);

        cell.appendChild(atomicNumber);
        cell.appendChild(clue);
        cell.appendChild(input);
    }

    table.appendChild(cell);
}

// Crear campos de respuesta

function createInput(type) {
    const input = document.createElement("input");

    input.type = "text";
    input.dataset.type = type;

    input.autocomplete = "off";
    input.spellcheck = false;

    input.setAttribute("autocorrect", "off");
    input.setAttribute("autocapitalize", "off");

    input.setAttribute(
        "aria-label",
        type === "symbol" ? "Símbolo" : "Nombre"
    );

    if (currentMode !== "full") {
        input.placeholder =
            type === "symbol" ? "Símbolo" : "Nombre";
    }

    if (type === "symbol") {
        input.maxLength = 3;
    }

    input.addEventListener("input", () => {
        input.closest(".element").classList.remove(
            "correct",
            "wrong"
        );
    });

    return input;
}

// Normalizar nombres:
// Ignorar tildes y mayúsculas.

function normalize(text) {
    return text
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// Nombres alternativos válidos

const alternatives = {
    Zn: ["Cinc"],
    Kr: ["Criptón"],
    Zr: ["Zirconio"],
    W: ["Tungsteno"],
    Ta: ["Tantalio"],
    I: ["Iodo"],
    Es: ["Einsteinio"],
    Lr: ["Laurencio"],
    Ds: ["Darmstadtio"]
};

function correctName(value, symbol, name) {
    const acceptedNames = [
        name,
        ...(alternatives[symbol] || [])
    ];

    return acceptedNames.some(
        accepted => normalize(value) === normalize(accepted)
    );
}

// Corregir el videojuego

function checkAnswers() {
    let good = 0;
    let bad = 0;
    let empty = 0;

    document.querySelectorAll(".element").forEach(cell => {

        const number = Number(cell.dataset.number);
        const [symbol, name] = data[number - 1];

        const inputs = [...cell.querySelectorAll("input")];

        cell.classList.remove("correct", "wrong");

        // Comprobar si falta alguna respuesta

        const incomplete = inputs.some(
            input => input.value.trim() === ""
        );

        if (incomplete) {
            empty++;
            cell.classList.add("wrong");
            return;
        }

        // Comprobar las respuestas

        const isCorrect = inputs.every(input => {
            const value = input.value.trim();

            if (input.dataset.type === "symbol") {
                return value === symbol;
            }

            return correctName(value, symbol, name);
        });

        if (isCorrect) {
            good++;
            cell.classList.add("correct");
        } else {
            bad++;
            cell.classList.add("wrong");
        }
    });

    // Actualizar puntuación

    goodText.textContent = good;
    badText.textContent = bad;
    emptyText.textContent = empty;

    const score = (good / data.length) * 10;

    scoreText.textContent =
        score.toFixed(2).replace(".", ",") + " / 10";

    // Mensaje según el resultado

    if (good === data.length) {
        message.textContent =
            "🏆 ¡Enhorabuena! ¡Has completado toda la tabla periódica!";

    } else if (score >= 8) {
        message.textContent =
            "🎉 ¡Muy bien! Ya casi te sabes toda la tabla.";

    } else if (score >= 5) {
        message.textContent =
            "👏 ¡Buen trabajo! Repasa las casillas rojas.";

    } else {
        message.textContent =
            "💪 ¡Sigue practicando! Puedes corregir tus respuestas.";
    }
}

// Reiniciar estadísticas

function resetStats() {
    goodText.textContent = "—";
    badText.textContent = "—";
    emptyText.textContent = data.length;
    scoreText.textContent = "—";

    message.textContent =
        currentMode === "full"
            ? "Escribe el símbolo arriba y el nombre debajo. ¡Sin pistas!"
            : "Completa las casillas y pulsa Corregir.";
}

// Botón corregir

document.getElementById("check").addEventListener(
    "click",
    checkAnswers
);

// Botón reiniciar

document.getElementById("reset").addEventListener(
    "click",
    () => {
        buildTable();
        resetStats();
    }
);

// Botón cambiar modo

document.getElementById("change").addEventListener(
    "click",
    () => {
        game.hidden = true;
        menu.hidden = false;
        table.innerHTML = "";
    }
);
