import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchMaestria, fetchMaestrias, formatUSD, formatDate } from "../lib/api";
import {
    MonitorPlay,
    Users,
    CalendarDays,
    Coins,
    BookOpen,
    Award,
    Target,
    ArrowRight,
    ChevronLeft,
} from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "../components/ui/accordion";
import CalculadoraWidget from "../components/CalculadoraWidget";
import { CALCULADORA_CONFIG } from "../config/calculadora.config";

const PLAN_DEMO = [
    {
        sem: "Primer Semestre",
        materias: ["Metodología de la investigación", "Fundamentos teóricos", "Seminario I"],
    },
    {
        sem: "Segundo Semestre",
        materias: ["Análisis avanzado", "Gestión estratégica", "Seminario II"],
    },
    {
        sem: "Tercer Semestre",
        materias: ["Proyecto aplicado", "Tópicos avanzados", "Seminario III"],
    },
    {
        sem: "Cuarto Semestre",
        materias: ["Trabajo de titulación", "Defensa de tesis"],
    },
];

const BENEFICIOS = [
    { icon: Award, title: "Título oficial", desc: "Avalado por el CES y SENESCYT." },
    { icon: BookOpen, title: "Plataforma 24/7", desc: "Acceso desde cualquier dispositivo." },
    { icon: Target, title: "Enfoque aplicado", desc: "Casos reales y proyecto final." },
    { icon: Users, title: "Red profesional", desc: "Networking con +5.000 egresados." },
];

export default function DetalleMaestria() {
    const { id } = useParams();
    const [maestria, setMaestria] = useState(null);
    const [allMaestrias, setAllMaestrias] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        Promise.all([fetchMaestria(id), fetchMaestrias()])
            .then(([m, list]) => {
                setMaestria(m);
                setAllMaestrias(list.data || []);
            })
            .catch(() => setMaestria(null))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="pt-32 max-w-7xl mx-auto px-6 md:px-10">
                <div className="h-96 bg-slate-100 animate-pulse rounded-3xl" />
            </div>
        );
    }

    if (!maestria) {
        return (
            <div className="pt-32 pb-24 text-center">
                <p className="text-slate-500">Maestría no encontrada.</p>
                <Link to="/maestrias" className="text-unemi-blue-primary font-bold underline">
                    Volver al catálogo
                </Link>
            </div>
        );
    }

    const cohorte = maestria.cohortes_inscripcion_abierta?.[0];
    const isOnline = (maestria.modalidad || "").toUpperCase().includes("LÍNEA") ||
                     (maestria.modalidad || "").toUpperCase().includes("LINEA");
    const ModIcon = isOnline ? MonitorPlay : Users;

    return (
        <div data-testid="detalle-page" className="pt-20">
            {/* HERO */}
            <section className="bg-gradient-to-br from-unemi-blue-dark via-unemi-blue-primary to-unemi-blue-light text-white">
                <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
                    <Link
                        to="/maestrias"
                        className="inline-flex items-center gap-1 text-sm text-slate-200 hover:text-white mb-6"
                    >
                        <ChevronLeft className="w-4 h-4" /> Catálogo
                    </Link>
                    <div className="grid lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2">
                            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] text-unemi-orange-light">
                                <span className="w-1.5 h-1.5 rounded-full bg-unemi-orange-primary animate-pulse" />
                                Inscripción abierta
                            </span>
                            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight mt-5 text-balance">
                                {maestria.nombre_maestria}
                            </h1>
                            <div className="flex flex-wrap gap-3 mt-6">
                                <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm">
                                    <ModIcon className="w-4 h-4" /> {maestria.modalidad}
                                </span>
                                <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm">
                                    <CalendarDays className="w-4 h-4" /> {cohorte?.cohorte}
                                </span>
                                <span className="inline-flex items-center gap-2 bg-unemi-orange-primary px-4 py-2 rounded-full text-sm font-bold">
                                    <Coins className="w-4 h-4" /> {formatUSD(cohorte?.valor_programa)}
                                </span>
                            </div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
                            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-unemi-orange-light">
                                Fechas clave
                            </p>
                            <div className="mt-4 space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-300">Inicio inscripción</span>
                                    <span className="font-semibold">{formatDate(cohorte?.fecha_inicio_inscripcion)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-300">Cierre inscripción</span>
                                    <span className="font-semibold">{formatDate(cohorte?.fecha_fin_inscripcion)}</span>
                                </div>
                            </div>
                            <Link
                                to="/inscripcion"
                                data-testid="detalle-cta-inscribirse"
                                className="mt-6 w-full inline-flex items-center justify-center gap-2 h-12 rounded-full bg-unemi-orange-primary text-white font-bold hover:bg-unemi-orange-primary/90"
                            >
                                Inscribirme ahora <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* BENEFICIOS BENTO */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
                <div className="grid md:grid-cols-2 gap-10 mb-14">
                    <div>
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-unemi-orange-primary">
                            ¿Por qué UNEMI?
                        </p>
                        <h2 className="font-heading text-3xl md:text-4xl text-unemi-blue-dark mt-3 leading-tight">
                            Una maestría que se adapta a tu vida profesional.
                        </h2>
                    </div>
                    <p className="text-slate-600 leading-relaxed self-end">
                        Programa diseñado para profesionales que buscan crecimiento sin
                        pausar su carrera. Modalidad flexible, contenidos actualizados y
                        acompañamiento académico permanente.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {BENEFICIOS.map((b, i) => {
                        const Icon = b.icon;
                        return (
                            <div
                                key={i}
                                className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-unemi-blue-light/40 hover:-translate-y-1 transition-all"
                            >
                                <span className="grid place-items-center w-11 h-11 rounded-xl bg-unemi-blue-primary/5 text-unemi-blue-primary mb-4">
                                    <Icon className="w-5 h-5" />
                                </span>
                                <p className="font-heading text-lg text-unemi-blue-dark">
                                    {b.title}
                                </p>
                                <p className="text-sm text-slate-600 mt-2">{b.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* PLAN DE ESTUDIOS + CALCULADORA */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 grid lg:grid-cols-5 gap-10">
                <div className={CALCULADORA_CONFIG.enabled ? "lg:col-span-3" : "lg:col-span-5"}>
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-unemi-orange-primary">
                        Plan de estudios
                    </p>
                    <h2 className="font-heading text-3xl md:text-4xl text-unemi-blue-dark mt-3 mb-8">
                        Cuatro semestres de formación aplicada.
                    </h2>
                    <Accordion type="single" collapsible className="space-y-3">
                        {PLAN_DEMO.map((s, i) => (
                            <AccordionItem
                                key={i}
                                value={`item-${i}`}
                                data-testid={`plan-item-${i}`}
                                className="bg-white border border-slate-200 rounded-2xl px-6"
                            >
                                <AccordionTrigger className="font-heading text-lg text-unemi-blue-dark hover:no-underline">
                                    {s.sem}
                                </AccordionTrigger>
                                <AccordionContent>
                                    <ul className="space-y-2 text-slate-600">
                                        {s.materias.map((mat, j) => (
                                            <li key={j} className="flex items-start gap-2 text-sm">
                                                <span className="w-1.5 h-1.5 rounded-full bg-unemi-orange-primary mt-2" />
                                                {mat}
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>

                <div className="lg:col-span-2">
                    {/* ================================================ */}
                    {/*  CALCULADORA — desactiva con `enabled: false`    */}
                    {/*  en calculadora.config.js                        */}
                    {/* ================================================ */}
                    {CALCULADORA_CONFIG.enabled && (
                        <div className="lg:sticky lg:top-28">
                            <CalculadoraWidget maestrias={allMaestrias} variant="card" />
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
