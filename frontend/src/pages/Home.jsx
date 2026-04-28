import { useEffect, useState, useMemo } from "react";
import { fetchMaestrias } from "../lib/api";
import CalculadoraWidget from "../components/CalculadoraWidget";
import MaestriaCard from "../components/MaestriaCard";
import SomosEvolucion from "../components/SomosEvolucion";
import { Input } from "../components/ui/input";
import { Search, Award, Users, BookOpenCheck, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CALCULADORA_CONFIG } from "../config/calculadora.config";

const STATS = [
    { icon: Award, label: "Acreditada CACES", value: "Categoría B" },
    { icon: Users, label: "Estudiantes activos", value: "+18.000" },
    { icon: BookOpenCheck, label: "Maestrías ofertadas", value: "+15" },
    { icon: Sparkles, label: "Años de trayectoria", value: "24" },
];

export default function Home() {
    const [maestrias, setMaestrias] = useState([]);
    const [query, setQuery] = useState("");
    const [filtroMod, setFiltroMod] = useState("TODAS");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMaestrias()
            .then((res) => setMaestrias(res.data || []))
            .finally(() => setLoading(false));
    }, []);

    const filtradas = useMemo(() => {
        return maestrias.filter((m) => {
            const matchTexto = m.nombre_maestria
                .toLowerCase()
                .includes(query.toLowerCase());
            const matchMod =
                filtroMod === "TODAS" ||
                (m.modalidad || "").toUpperCase() === filtroMod;
            return matchTexto && matchMod;
        });
    }, [maestrias, query, filtroMod]);

    return (
        <div data-testid="home-page" className="pt-20">
            {/* HERO */}
            <section className="relative bg-unemi-blue-dark text-white overflow-hidden">
                <div
                    className="absolute inset-0 opacity-40 grain-overlay"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1664273891579-22f28332f3c4?crop=entropy&cs=srgb&fm=jpg&q=80&w=2000')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-unemi-blue-dark via-unemi-blue-dark/90 to-unemi-blue-primary/85" />
                <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 grid lg:grid-cols-2 gap-14 items-center">
                    <div className="animate-fade-up">
                        <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-unemi-orange-light">
                            <span className="w-1.5 h-1.5 rounded-full bg-unemi-orange-primary animate-pulse" />
                            Inscripciones 2026 abiertas
                        </span>
                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight mt-6 text-balance">
                            Tu próximo título de{" "}
                            <span className="italic text-unemi-orange-light">maestría</span>{" "}
                            empieza con un cálculo claro.
                        </h1>
                        <p className="mt-6 text-base md:text-lg text-slate-200/90 max-w-xl leading-relaxed">
                            UNEMI te acompaña con maestrías acreditadas, modalidad en línea
                            y presencial, y un plan de financiamiento que se adapta a tu
                            bolsillo.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                to="/maestrias"
                                data-testid="hero-cta-explorar"
                                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-unemi-orange-primary text-white font-bold hover:bg-unemi-orange-primary/90 shadow-xl shadow-unemi-orange-primary/30"
                            >
                                Explorar maestrías
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/inscripcion"
                                className="inline-flex items-center gap-2 h-12 px-7 rounded-full border-2 border-white/30 text-white font-bold hover:bg-white/10"
                            >
                                Cómo inscribirme
                            </Link>
                        </div>
                    </div>

                    <div className="lg:justify-self-end w-full">
                        {/* ================================================ */}
                        {/*  CALCULADORA — comenta esta línea o pon          */}
                        {/*  `enabled: false` en calculadora.config.js       */}
                        {/*  para ocultarla sin afectar nada más.            */}
                        {/* ================================================ */}
                        {CALCULADORA_CONFIG.enabled && (
                            <CalculadoraWidget maestrias={maestrias} />
                        )}
                    </div>
                </div>
            </section>

            {/* SOMOS EVOLUCIÓN */}
            <SomosEvolucion />

            {/* STAT RIBBON */}
            <section className="border-y border-slate-200 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-200">
                    {STATS.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <div key={i} className="px-4 md:px-6 py-8 flex items-center gap-4">
                                <span className="grid place-items-center w-11 h-11 rounded-xl bg-unemi-blue-primary/5 text-unemi-blue-primary">
                                    <Icon className="w-5 h-5" />
                                </span>
                                <div>
                                    <p className="font-heading text-xl text-unemi-blue-dark font-semibold">
                                        {s.value}
                                    </p>
                                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                                        {s.label}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* CATALOGO */}
            <section data-testid="home-catalogo" className="max-w-7xl mx-auto px-6 md:px-10 py-20">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-unemi-orange-primary">
                            Catálogo 2026
                        </p>
                        <h2 className="font-heading text-3xl md:text-4xl text-unemi-blue-dark mt-2 max-w-2xl">
                            Maestrías con inscripción abierta
                        </h2>
                    </div>
                    <Link
                        to="/maestrias"
                        className="text-sm font-bold text-unemi-blue-primary hover:text-unemi-orange-primary inline-flex items-center gap-1"
                    >
                        Ver todas <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="flex flex-col md:flex-row gap-3 mb-10">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                            data-testid="home-search"
                            placeholder="Buscar maestría..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="pl-11 h-12 bg-white border-slate-200 rounded-xl"
                        />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {["TODAS", "EN LÍNEA", "PRESENCIAL"].map((mod) => (
                            <button
                                key={mod}
                                data-testid={`filter-${mod.replace(" ", "-")}`}
                                onClick={() => setFiltroMod(mod)}
                                className={
                                    "h-12 px-5 rounded-xl text-sm font-bold border transition-all " +
                                    (filtroMod === mod
                                        ? "bg-unemi-blue-primary text-white border-unemi-blue-primary"
                                        : "bg-white text-unemi-blue-primary border-slate-200 hover:border-unemi-blue-primary")
                                }
                            >
                                {mod}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-72 bg-slate-100 animate-pulse rounded-2xl" />
                        ))}
                    </div>
                ) : filtradas.length === 0 ? (
                    <div className="py-24 text-center text-slate-500">
                        No se encontraron maestrías con esos criterios.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtradas.map((m, i) => (
                            <MaestriaCard key={m.pk} maestria={m} index={i} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
