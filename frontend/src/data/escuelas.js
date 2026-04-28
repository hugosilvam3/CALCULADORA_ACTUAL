/**
 * ============================================================
 *  DATA · ESCUELAS UNEMI
 * ============================================================
 *  Cada escuela = una landing independiente. Para activar otra,
 *  llena los campos `hero`, `beneficios`, `metodologia`, `faq`,
 *  `testimonios` con la data correspondiente y pon `activa: true`.
 *
 *  La landing se construye automáticamente desde estos datos.
 * ============================================================
 */

export const ESCUELAS = {
    educacion: {
        slug: "educacion",
        slugApi: "educacion-comunicacion", // matches backend `escuela` field
        activa: true,
        nombreCorto: "Educación",
        nombreCompleto: "Escuela de Educación y Comunicación",
        eyebrow: "Forma educadores con visión global",
        colorAcento: "#fc7e00",
        hero: {
            titulo: "Inspira generaciones. Transforma el aula.",
            subtitulo:
                "Maestrías diseñadas para docentes, comunicadores y líderes educativos que quieren elevar el impacto de su práctica profesional.",
            imagen: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=entropy&cs=srgb&fm=jpg&q=80&w=2000",
            ctaPrimario: "Calcular mi inversión",
            ctaSecundario: "Ver maestrías",
            stats: [
                { valor: "+1.500", label: "Educadores formados" },
                { valor: "98%", label: "Tasa de graduación" },
                { valor: "4", label: "Maestrías activas" },
            ],
        },
        beneficios: {
            eyebrow: "Por qué Educación UNEMI",
            titulo: "Una escuela que entiende al docente moderno.",
            items: [
                {
                    icon: "GraduationCap",
                    title: "Docentes con experiencia internacional",
                    desc: "Aprende de profesionales con publicaciones en revistas indexadas y experiencia en aulas reales.",
                },
                {
                    icon: "MonitorPlay",
                    title: "Modalidad 100% en línea",
                    desc: "Plataforma 24/7 con clases sincrónicas semanales que respetan tu carga laboral.",
                },
                {
                    icon: "Sparkles",
                    title: "Metodología aplicada",
                    desc: "Cada módulo termina con un proyecto que puedes implementar en tu institución educativa.",
                },
                {
                    icon: "Award",
                    title: "Título avalado por SENESCYT",
                    desc: "Tu maestría tiene validez nacional e internacional automática.",
                },
            ],
        },
        metodologia: {
            eyebrow: "Metodología",
            titulo: "Aprendes haciendo, no memorizando.",
            descripcion:
                "Cada módulo combina teoría aplicada, casos de estudio reales en contextos educativos ecuatorianos y un proyecto integrador que se implementa en tu propia aula.",
            pasos: [
                { num: "01", title: "Diagnóstico", desc: "Evalúas tu contexto educativo actual." },
                { num: "02", title: "Marco teórico", desc: "Construyes una base conceptual sólida." },
                { num: "03", title: "Diseño", desc: "Creas una propuesta de innovación pedagógica." },
                { num: "04", title: "Implementación", desc: "Aplicas tu propuesta en tu institución." },
                { num: "05", title: "Evaluación", desc: "Mides impacto y socializas resultados." },
            ],
        },
        testimonios: [
            {
                nombre: "Lcda. María Cevallos",
                cargo: "Coordinadora académica · Guayas",
                quote: "La maestría me dio herramientas para liderar el cambio en mi colegio. Hoy soy referente en innovación educativa.",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
            },
            {
                nombre: "Lic. Carlos Tomalá",
                cargo: "Docente bilingüe · Quito",
                quote: "Pude estudiar sin pausar mi trabajo. La modalidad en línea es seria, exigente y muy bien organizada.",
                avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop",
            },
            {
                nombre: "Mgs. Ana Reyes",
                cargo: "Comunicadora institucional · Cuenca",
                quote: "El componente práctico es real. Mi proyecto de titulación se convirtió en política institucional.",
                avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
            },
        ],
        faq: [
            {
                q: "¿Necesito ser docente activo para postular?",
                a: "No. Las maestrías están abiertas a profesionales de cualquier área que quieran especializarse en educación, comunicación o lingüística aplicada.",
            },
            {
                q: "¿Cuántas horas semanales debo dedicar?",
                a: "Entre 10 y 12 horas semanales: clases sincrónicas, lecturas, foros y proyecto integrador.",
            },
            {
                q: "¿Hay cupo limitado por cohorte?",
                a: "Sí. Cada cohorte abre 30 cupos para garantizar acompañamiento personalizado del tutor.",
            },
            {
                q: "¿Puedo financiar el programa?",
                a: "Sí. Ofrecemos planes diferidos hasta 24 cuotas y descuentos por pago al contado. Usa la calculadora arriba.",
            },
        ],
    },

    // ----------- ESCUELAS PENDIENTES (placeholders) -----------
    ciencias: {
        slug: "ciencias",
        slugApi: "ciencias-ingenieria",
        activa: false,
        nombreCorto: "Ciencias e Ingeniería",
        nombreCompleto: "Escuela de Ciencias e Ingeniería",
    },
    administrativas: {
        slug: "administrativas",
        slugApi: "administrativas",
        activa: false,
        nombreCorto: "Administrativas y Comerciales",
        nombreCompleto: "Escuela de Ciencias Administrativas y Comerciales",
    },
    salud: {
        slug: "salud",
        slugApi: "salud",
        activa: false,
        nombreCorto: "Salud y Servicios Sociales",
        nombreCompleto: "Escuela de Ciencias de la Salud y Servicios Sociales",
    },
    sociales: {
        slug: "sociales",
        slugApi: "sociales",
        activa: false,
        nombreCorto: "Ciencias Sociales",
        nombreCompleto: "Escuela de Ciencias Sociales",
    },
};

export const ESCUELAS_LIST = Object.values(ESCUELAS);
