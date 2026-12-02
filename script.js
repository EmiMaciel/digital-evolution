
const initialState = {
    money: 500000,
    competition: 40,
    productivity: 50,
    customers: 55,
    employees: 80,
    days: 90
};

let stats = { ...initialState };

let current = 0;

let history = [];

const chapters = [

{
    day: 1,
    chapter: "CAPÍTULO 01",
    type: "CRISIS",
    tag: "ALERTA EMPRESARIAL",
    location: "OFICINAS CENTRALES · CIUDAD DE MÉXICO",
    symbol: "⚠",
    caption: "NOVATECH RETAIL // OPERACIONES",
    title: "El inicio de la crisis",

    description:
    "NovaTech lleva años dependiendo de sus tiendas físicas. Sin embargo, los consumidores están migrando hacia plataformas digitales y las ventas de la empresa han disminuido un 20%.",

    person: "Javier Domínguez",
    role: "Director financiero",
    avatar: "JD",

    message:
    "CEO, tenemos un problema. La competencia está vendiendo en línea y nuestros clientes están migrando. El consejo quiere una estrategia digital antes de que termine el trimestre.",

    options: [

        {
            title: "Construir una tienda en línea",
            description:
            "Crear un sitio web de comercio electrónico con pagos digitales, catálogo y pedidos.",
            cost: 100000,
            days: 15,
            effects: {
                competition: 15,
                customers: 10
            },
            result:
            "La tienda digital comienza a atraer nuevos clientes. Ahora NovaTech puede vender más allá de sus establecimientos físicos."
        },

        {
            title: "Mantener el modelo tradicional",
            description:
            "Evitar inversiones digitales y concentrarse en las sucursales existentes.",
            cost: 0,
            days: 5,
            effects: {
                competition: -8,
                customers: -8
            },
            result:
            "El gasto se mantiene bajo, pero los consumidores continúan migrando a la competencia digital."
        },

        {
            title: "Crear una aplicación móvil",
            description:
            "Desarrollar una app con promociones, compras, seguimiento de pedidos y atención.",
            cost: 180000,
            days: 25,
            effects: {
                competition: 20,
                customers: 15,
                productivity: 5
            },
            result:
            "La empresa crea un nuevo canal de ventas. La inversión es alta, pero los clientes comienzan a interactuar más con la marca."
        }

    ]
},

{
    day: 18,
    chapter: "CAPÍTULO 02",
    type: "OPERACIONES",
    tag: "PROBLEMA INTERNO",
    location: "CENTRO DE DISTRIBUCIÓN",
    symbol: "⚙",
    caption: "SISTEMA DE INVENTARIO // ERROR",

    title: "El caos del inventario",

    description:
    "El almacén está desorganizado. Algunos productos aparecen agotados en el sistema, aunque físicamente existen. Otros se compran en exceso y permanecen almacenados.",

    person: "Mariana López",
    role: "Gerente de operaciones",
    avatar: "ML",

    message:
    "Estamos perdiendo tiempo y dinero. El inventario se actualiza manualmente y tenemos errores todos los días. Necesitamos una solución antes de que afecte más las ventas.",

    options: [

        {
            title: "Implementar un sistema ERP",
            description:
            "Integrar inventarios, ventas, compras y administración mediante un sistema empresarial.",
            cost: 120000,
            days: 20,
            effects: {
                productivity: 20,
                competition: 10
            },
            result:
            "Los departamentos comienzan a compartir información. Se reducen errores y la dirección obtiene datos en tiempo real."
        },

        {
            title: "Digitalizar únicamente el almacén",
            description:
            "Instalar un sistema de códigos y control digital de existencias.",
            cost: 70000,
            days: 12,
            effects: {
                productivity: 15,
                customers: 5
            },
            result:
            "El almacén mejora su precisión y los productos se encuentran con mayor facilidad. Sin embargo, otros departamentos continúan trabajando por separado."
        },

        {
            title: "Continuar con los registros manuales",
            description:
            "Evitar gastos y pedir al personal que revise y actualice los registros.",
            cost: 0,
            days: 8,
            effects: {
                productivity: -12,
                customers: -5
            },
            result:
            "Los problemas persisten. El personal dedica más tiempo a corregir errores que a realizar actividades productivas."
        }

    ]
},

{
    day: 35,
    chapter: "CAPÍTULO 03",
    type: "TECNOLOGÍA",
    tag: "OPORTUNIDAD TECNOLÓGICA",
    location: "SALA DE INNOVACIÓN",
    symbol: "AI",
    caption: "INTELIGENCIA ARTIFICIAL // PROPUESTA",

    title: "La oportunidad de la inteligencia artificial",

    description:
    "Una empresa tecnológica ofrece soluciones de inteligencia artificial. NovaTech podría mejorar la atención, predecir ventas y tomar decisiones basadas en datos.",

    person: "Sofía Ramírez",
    role: "Directora de innovación",
    avatar: "SR",

    message:
    "Tenemos una oportunidad. Podemos utilizar inteligencia artificial para responder clientes, analizar ventas y anticipar qué productos tendrán mayor demanda. Pero debemos elegir correctamente.",

    options: [

        {
            title: "Implementar un chatbot",
            description:
            "Crear un asistente virtual que atienda preguntas y solicitudes las 24 horas.",
            cost: 60000,
            days: 10,
            effects: {
                customers: 15,
                productivity: 10
            },
            result:
            "Los clientes reciben respuestas más rápidas y el equipo puede concentrarse en problemas más complejos."
        },

        {
            title: "Analizar ventas con IA",
            description:
            "Utilizar inteligencia artificial para predecir demanda y descubrir tendencias de consumo.",
            cost: 90000,
            days: 15,
            effects: {
                productivity: 20,
                competition: 15
            },
            result:
            "La empresa comienza a anticipar la demanda. Las compras se planifican mejor y las decisiones se basan en datos."
        },

        {
            title: "No invertir todavía",
            description:
            "Esperar a que la inteligencia artificial sea más accesible antes de implementarla.",
            cost: 0,
            days: 10,
            effects: {
                competition: -5
            },
            result:
            "La empresa evita gastos, pero pierde la oportunidad de aprovechar tecnologías que podrían mejorar sus resultados."
        }

    ]
},

{
    day: 52,
    chapter: "CAPÍTULO 04",
    type: "PERSONAL",
    tag: "CONFLICTO ORGANIZACIONAL",
    location: "REUNIÓN DE EMPLEADOS",
    symbol: "👥",
    caption: "RECURSOS HUMANOS // INCERTIDUMBRE",

    title: "El miedo al cambio",

    description:
    "Los empleados han escuchado rumores sobre automatización y posibles despidos. Algunos trabajadores se resisten a utilizar las nuevas herramientas digitales.",

    person: "Carlos Méndez",
    role: "Representante del personal",
    avatar: "CM",

    message:
    "Los trabajadores están preocupados. Muchos creen que la tecnología va a reemplazarlos. Si no hacemos algo, podemos perder talento y generar un ambiente de trabajo complicado.",

    options: [

        {
            title: "Capacitar a todo el personal",
            description:
            "Ofrecer cursos de herramientas digitales, automatización y nuevas competencias.",
            cost: 50000,
            days: 12,
            effects: {
                productivity: 15,
                employees: 15,
                customers: 5
            },
            result:
            "Los empleados adquieren nuevas habilidades y comienzan a utilizar la tecnología con mayor confianza."
        },

        {
            title: "Capacitar únicamente a los directivos",
            description:
            "Concentrar la inversión en las personas que tomarán las decisiones tecnológicas.",
            cost: 20000,
            days: 8,
            effects: {
                productivity: 5
            },
            result:
            "Los directivos mejoran sus conocimientos, pero el resto del personal todavía enfrenta dificultades para adaptarse."
        },

        {
            title: "Automatizar y reducir puestos",
            description:
            "Sustituir tareas repetitivas mediante tecnología y reducir parte de la plantilla.",
            cost: 30000,
            days: 7,
            effects: {
                productivity: 20,
                employees: -30,
                customers: -10
            },
            result:
            "La empresa aumenta la eficiencia, pero los despidos provocan desmotivación y preocupación entre los trabajadores."
        }

    ]
},

{
    day: 70,
    chapter: "CAPÍTULO 05",
    type: "ESTRATEGIA",
    tag: "DECISIÓN FINAL",
    location: "CONSEJO DIRECTIVO",
    symbol: "↗",
    caption: "NOVATECH // FUTURO",

    title: "El futuro de NovaTech",

    description:
    "La empresa ha cambiado. Ahora debes decidir qué modelo de negocio seguirá durante los próximos años. Esta decisión definirá su posición en la economía digital.",

    person: "Laura Fernández",
    role: "Presidenta del consejo",
    avatar: "LF",

    message:
    "Llegamos a la última etapa. Necesitamos una estrategia para crecer. No basta con modernizarnos: debemos generar ingresos, competir y construir una empresa sostenible.",

    options: [

        {
            title: "Comercio electrónico y entregas",
            description:
            "Expandir las ventas digitales y ofrecer entregas a domicilio.",
            cost: 80000,
            days: 15,
            effects: {
                competition: 20,
                customers: 15
            },
            result:
            "NovaTech amplía su mercado, mejora la experiencia de compra y puede llegar a clientes que antes no atendía."
        },

        {
            title: "Modelo de suscripción",
            description:
            "Ofrecer membresías con beneficios, servicios y descuentos exclusivos.",
            cost: 100000,
            days: 20,
            effects: {
                competition: 15,
                productivity: 15
            },
            result:
            "La empresa crea una fuente de ingresos recurrentes y fortalece la relación con sus clientes."
        },

        {
            title: "Conservar el modelo tradicional",
            description:
            "Continuar vendiendo en establecimientos físicos sin nuevas estrategias digitales.",
            cost: 0,
            days: 5,
            effects: {
                competition: -15
            },
            result:
            "NovaTech mantiene sus operaciones, pero su crecimiento se limita mientras la competencia avanza digitalmente."
        }

    ]
}

];


// ELEMENTS

const intro = document.getElementById("intro");
const simulation = document.getElementById("simulation");
const ending = document.getElementById("ending");

const modal = document.getElementById("eventModal");


// START

document.getElementById("startGame").addEventListener("click", () => {

    stats = { ...initialState };

    current = 0;

    history = [];

    intro.classList.add("hidden");

    ending.classList.add("hidden");

    simulation.classList.remove("hidden");

    updateUI();

    showChapter();

});


// SHOW CHAPTER

function showChapter() {

    if (current >= chapters.length) {

        finishGame();

        return;

    }

    const chapter = chapters[current];

    document.getElementById("dayLabel").textContent =
        `DÍA ${chapter.day}`;

    document.getElementById("chapterNumber").textContent =
        chapter.chapter;

    document.getElementById("chapterType").textContent =
        chapter.type;

    document.getElementById("eventTag").textContent =
        chapter.tag;

    document.getElementById("storyLocation").textContent =
        chapter.location;

    document.getElementById("sceneSymbol").textContent =
        chapter.symbol;

    document.getElementById("imageCaption").textContent =
        chapter.caption;

    document.getElementById("storyTitle").textContent =
        chapter.title;

    document.getElementById("storyDescription").textContent =
        chapter.description;

    document.getElementById("messageAvatar").textContent =
        chapter.avatar;

    document.getElementById("messageName").textContent =
        chapter.person;

    document.getElementById("messageRole").textContent =
        chapter.role;

    document.getElementById("messageText").textContent =
        chapter.message;

    document.getElementById("choiceCounter").textContent =
        `${String(current + 1).padStart(2, "0")} / 05`;

    renderChoices(chapter);

}


// RENDER CHOICES

function renderChoices(chapter) {

    const container = document.getElementById("choices");

    container.innerHTML = "";

    chapter.options.forEach((option, index) => {

        const letter = String.fromCharCode(65 + index);

        const choice = document.createElement("div");

        choice.className = "choice";

        choice.innerHTML = `

            <div class="choice-letter">${letter}</div>

            <div class="choice-body">

                <h3>${option.title}</h3>

                <p>${option.description}</p>

                <div class="choice-cost">
                    COSTO: ${money(option.cost)}
                    &nbsp; // &nbsp;
                    ${option.days} DÍAS
                </div>

            </div>

            <div class="choice-arrow">→</div>

        `;

        if (option.cost > stats.money) {

            choice.style.opacity = ".35";

            choice.style.cursor = "not-allowed";

            choice.querySelector(".choice-body").innerHTML += `
                <p style="color:#ff6d82;margin-top:8px;">
                    PRESUPUESTO INSUFICIENTE
                </p>
            `;

        } else {

            choice.addEventListener("click", () => {

                selectChoice(index);

            });

        }

        container.appendChild(choice);

    });

}


// SELECT CHOICE

function selectChoice(index) {

    const chapter = chapters[current];

    const option = chapter.options[index];

    if (option.cost > stats.money) {

        return;

    }

    const old = { ...stats };

    stats.money -= option.cost;

    stats.days -= option.days;

    Object.entries(option.effects).forEach(([key, value]) => {

        stats[key] = clamp(stats[key] + value, 0, 100);

    });

    history.push({

        chapter: chapter.title,

        option: option.title,

        cost: option.cost,

        result: option.result

    });

    updateUI();

    showEvent(option, old);

}


// EVENT

function showEvent(option, old) {

    document.getElementById("modalTitle").textContent =
        option.title;

    document.getElementById("modalDescription").textContent =
        option.result;

    const effects = document.getElementById("modalEffects");

    effects.innerHTML = "";

    const labels = {

        money: "Capital",

        productivity: "Productividad",

        competition: "Competitividad",

        customers: "Clientes",

        employees: "Personal",

        days: "Tiempo"

    };

    const keys = ["money", ...Object.keys(option.effects), "days"];

    keys.forEach(key => {

        let difference = stats[key] - old[key];

        if (difference === 0) return;

        const row = document.createElement("div");

        row.className = "effect-line";

        let value;

        if (key === "money") {

            value = money(Math.abs(difference));

        } else if (key === "days") {

            value = `${Math.abs(difference)} días`;

        } else {

            value = `${Math.abs(difference)} puntos`;

        }

        const sign = difference > 0 ? "+" : "−";

        row.innerHTML = `
            <span>${labels[key]}</span>
            <strong>${sign}${value}</strong>
        `;

        effects.appendChild(row);

    });

    modal.classList.remove("hidden");

}


// CONTINUE

document.getElementById("continueButton").addEventListener("click", () => {

    modal.classList.add("hidden");

    current++;

    if (current >= chapters.length) {

        finishGame();

    } else {

        showChapter();

    }

});


// UPDATE UI

function updateUI() {

    document.getElementById("money").textContent =
        money(stats.money);

    document.getElementById("competition").textContent =
        stats.competition;

    document.getElementById("productivity").textContent =
        stats.productivity;

    document.getElementById("customers").textContent =
        stats.customers;

    document.getElementById("employees").textContent =
        stats.employees;

    document.getElementById("timeRemaining").textContent =
        `${stats.days} DÍAS`;


    document.getElementById("moneyBar").style.width =
        `${(stats.money / 500000) * 100}%`;

    document.getElementById("competitionBar").style.width =
        `${stats.competition}%`;

    document.getElementById("productivityBar").style.width =
        `${stats.productivity}%`;

    document.getElementById("customersBar").style.width =
        `${stats.customers}%`;

    document.getElementById("employeesBar").style.width =
        `${stats.employees}%`;


    const condition = document.getElementById("companyCondition");

    if (
        stats.competition >= 70 &&
        stats.productivity >= 70
    ) {

        condition.innerHTML = `
            <span class="condition-dot" style="background:#4ee0a1"></span>
            <span style="color:#4ee0a1">EN CRECIMIENTO</span>
        `;

    } else if (
        stats.competition < 25 ||
        stats.money < 50000
    ) {

        condition.innerHTML = `
            <span class="condition-dot"></span>
            <span>EN RIESGO</span>
        `;

    } else {

        condition.innerHTML = `
            <span class="condition-dot" style="background:#ffca62"></span>
            <span style="color:#ffca62">EN TRANSFORMACIÓN</span>
        `;

    }


    updateJournal();

}


// JOURNAL

function updateJournal() {

    const container = document.getElementById("journalList");

    if (history.length === 0) {

        container.innerHTML = `
            <div class="journal-empty">
                Tus decisiones aparecerán aquí.
            </div>
        `;

        return;

    }

    container.innerHTML = "";

    history.forEach((item, index) => {

        const row = document.createElement("div");

        row.className = "journal-item";

        row.innerHTML = `
            <span class="journal-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <span>
                ${item.option}
            </span>
        `;

        container.appendChild(row);

    });

}


// ENDING

function finishGame() {

    simulation.classList.add("hidden");

    ending.classList.remove("hidden");

    const average =
        (stats.competition +
         stats.productivity +
         stats.customers +
         stats.employees) / 4;

    let result;


    // CRISIS

    if (
        stats.money < 30000 ||
        stats.competition < 20 ||
        stats.customers < 20
    ) {

        result = {

            icon: "🔴",

            title: "NovaTech no logró sobrevivir",

            description:
            "Las decisiones tomadas no fueron suficientes para mantener la estabilidad de la empresa. La organización enfrenta una crisis financiera y competitiva.",

            economic:
            "La empresa perdió competitividad y enfrenta dificultades para mantener sus ingresos. El presupuesto disponible es insuficiente para sostener operaciones y financiar nuevas inversiones.",

            technology:
            "La transformación digital fue insuficiente o se implementó sin una estrategia clara. NovaTech necesita modernizar sus canales de venta, automatizar procesos y utilizar datos para tomar mejores decisiones.",

            human:
            "La organización enfrenta problemas de adaptación y satisfacción. La falta de capacitación o los cambios mal gestionados afectan a los trabajadores y al servicio."
        };

    }


    // AUTOMATION PROBLEM

    else if (
        stats.productivity >= 75 &&
        stats.employees < 45
    ) {

        result = {

            icon: "🤖",

            title: "Una empresa eficiente, pero deshumanizada",

            description:
            "La automatización mejoró los procesos, pero la transformación perjudicó la estabilidad de los trabajadores.",

            economic:
            "La empresa redujo costos y mejoró la productividad. Sin embargo, los problemas laborales pueden generar rotación, conflictos y costos adicionales.",

            technology:
            "NovaTech logró implementar tecnologías de automatización que aumentaron la eficiencia. El reto ahora es integrar la tecnología con una estrategia sostenible.",

            human:
            "Los trabajadores enfrentan incertidumbre y desmotivación. La empresa necesita capacitación, comunicación y nuevas oportunidades de desarrollo."
        };

    }


    // GOOD ENDING

    else if (
        average >= 70 &&
        stats.money >= 50000 &&
        stats.competition >= 65 &&
        stats.customers >= 65 &&
        stats.employees >= 60
    ) {

        result = {

            icon: "🏆",

            title: "NovaTech conquistó la economía digital",

            description:
            "Tus decisiones lograron transformar la empresa. NovaTech ahora es más competitiva, productiva y preparada para el futuro.",

            economic:
            "La organización conserva recursos financieros y ha generado oportunidades de crecimiento. La digitalización de ventas y procesos permite reducir costos y ampliar su mercado.",

            technology:
            "NovaTech incorporó herramientas digitales, automatización e inteligencia artificial para mejorar sus operaciones y fortalecer su toma de decisiones.",

            human:
            "La transformación se realizó de manera equilibrada. Los empleados se adaptaron a nuevas tecnologías y la experiencia de los clientes mejoró."
        };

    }


    // MEDIUM ENDING

    else if (average >= 50) {

        result = {

            icon: "🟡",

            title: "NovaTech logró adaptarse parcialmente",

            description:
            "La empresa avanzó hacia la digitalización, pero todavía necesita mejorar algunas áreas para competir con éxito.",

            economic:
            "Se lograron algunos avances, aunque las inversiones y resultados todavía requieren optimización. La empresa debe priorizar proyectos que generen mayores beneficios.",

            technology:
            "La adopción tecnológica comenzó, pero aún existen procesos que necesitan automatización e integración. Es importante continuar aprovechando las herramientas digitales.",

            human:
            "Los trabajadores comenzaron a adaptarse, pero se requiere capacitación y una mejor estrategia de gestión del cambio."
        };

    }


    // DEFAULT

    else {

        result = {

            icon: "⚠️",

            title: "NovaTech sigue en transformación",

            description:
            "La empresa comenzó su modernización, pero las decisiones no generaron resultados suficientes.",

            economic:
            "Los recursos deben utilizarse con mayor eficiencia. Es necesario evaluar las inversiones y priorizar las estrategias con mayor retorno.",

            technology:
            "La empresa necesita ampliar su adopción tecnológica y mejorar la integración de sus sistemas.",

            human:
            "La transformación requiere mayor participación de los empleados, capacitación y comunicación."
        };

    }


    document.getElementById("endingIcon").textContent =
        result.icon;

    document.getElementById("endingTitle").textContent =
        result.title;

    document.getElementById("endingDescription").textContent =
        result.description;

    document.getElementById("economicReport").textContent =
        result.economic;

    document.getElementById("technologyReport").textContent =
        result.technology;

    document.getElementById("humanReport").textContent =
        result.human;


    document.getElementById("endingStats").innerHTML = `

        <div class="ending-stat">
            <span>CAPITAL</span>
            <strong>${money(stats.money)}</strong>
        </div>

        <div class="ending-stat">
            <span>COMPETITIVIDAD</span>
            <strong>${stats.competition}/100</strong>
        </div>

        <div class="ending-stat">
            <span>PRODUCTIVIDAD</span>
            <strong>${stats.productivity}/100</strong>
        </div>

        <div class="ending-stat">
            <span>CLIENTES</span>
            <strong>${stats.customers}/100</strong>
        </div>

        <div class="ending-stat">
            <span>PERSONAL</span>
            <strong>${stats.employees}/100</strong>
        </div>

    `;

}


// RESTART

document.getElementById("restartGame").addEventListener("click", () => {

    stats = { ...initialState };

    current = 0;

    history = [];

    ending.classList.add("hidden");

    simulation.classList.add("hidden");

    intro.classList.remove("hidden");

    updateUI();

});


// HELPERS

function money(value) {

    return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        maximumFractionDigits: 0
    }).format(value);

}


function clamp(value, min, max) {

    return Math.min(Math.max(value, min), max);

}


// INITIAL

updateUI();
