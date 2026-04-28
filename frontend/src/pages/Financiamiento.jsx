import { useEffect, useState } from "react";
import { fetchMaestrias } from "../lib/api";
import CalculadoraWidget from "../components/CalculadoraWidget";
import { CALCULADORA_CONFIG } from "../config/calculadora.config";
import { Coins, ShieldCheck, TrendingUp, Wallet, Sparkles } from "lucide-react";

const VENTAJAS = [
    {
        icon: Wallet,
        title: "Cuota inicial flexible",
        desc: "Define cuánto puedes pagar al inicio según tu presupuesto.",
    },
    {
        icon: TrendingUp,
        title: "Plazos hasta 30 meses",
        desc: "Distribuye el pago en cuotas mensuales cómodas.",
    },
    {
        icon: ShieldCheck,
        title: "Sin intereses ocultos",
        desc: "Cálculo transparente directamente sobre el valor del programa.",
    },
    {
        icon: Sparkles,
        title: "Descuentos institucionales",
        desc: "Beneficios para egresados UNEMI y pago al contado.",
    },
];

export default function Financiamiento() {
    const [maestrias, setMaestrias] = useState([]);

    useEffect(() => {
        fetchMaestrias().then((res) => setMaestrias(res.data || []));
    }, []);

    return (
        <div data-testid="financiamiento-page" className="pt-32 pb-24">
            <section className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid lg:grid-cols-5 gap-12 items-start">
                    <div className="lg:col-span-2">
                        <span className="inline-flex items-center gap-2 bg-unemi-orange-primary/10 text-unemi-orange-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.22em]">
                            <Coins className="w-3 h-3" /> Financiamiento
                        </span>
                        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-unemi-blue-dark mt-5 leading-[1.05]">
                            Invierte en tu{" "}
                            <span className="italic text-unemi-orange-primary">futuro</span>{" "}
                            con un plan claro.
                        </h1>
                        <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed max-w-md">
                            Selecciona la maestría, define tu cuota inicial y descubre al
                            instante cuánto pagarías cada mes. Sin sorpresas, sin letras
                            chicas.
                        </p>

                        <div className="mt-10 grid sm:grid-cols-2 gap-4">
                            {VENTAJAS.map((v, i) => {
                                const Icon = v.icon;
                                return (
                                    <div
                                        key={i}
                                        className="bg-white border border-slate-200 rounded-2xl p-5"
                                    >
                                        <span className="grid place-items-center w-10 h-10 rounded-lg bg-unemi-blue-primary/5 text-unemi-blue-primary mb-3">
                                            <Icon className="w-4 h-4" />
                                        </span>
                                        <p className="font-heading text-base text-unemi-blue-dark">
                                            {v.title}
                                        </p>
                                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                                            {v.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        {/* ================================================ */}
                        {/*  CALCULADORA — desactiva con `enabled: false`    */}
                        {/*  en calculadora.config.js                        */}
                        {/* ================================================ */}
                        {CALCULADORA_CONFIG.enabled && (
                            <div className="lg:sticky lg:top-28">
                                <CalculadoraWidget maestrias={maestrias} variant="card" />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 md:px-10 mt-24">
                <div className="bg-unemi-blue-dark text-white rounded-3xl p-10 md:p-14 relative overflow-hidden">
                    <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-unemi-orange-primary/20 blur-3xl" />
                    <div className="relative">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-unemi-orange-light">
                            Atención personalizada
                        </p>
                        <h2 className="font-heading text-3xl md:text-4xl mt-3 max-w-xl">
                            ¿Necesitas un plan de pago a la medida?
                        </h2>
                        <p className="mt-4 text-slate-300 max-w-lg">
                            Nuestro equipo de admisiones diseña planes especiales según tu
                            situación. Conversemos.
                        </p>
                        <a
                            href="/contacto"
                            className="mt-7 inline-flex items-center gap-2 h-12 px-7 rounded-full bg-unemi-orange-primary text-white font-bold hover:bg-unemi-orange-primary/90"
                        >
                            Hablar con un asesor
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
