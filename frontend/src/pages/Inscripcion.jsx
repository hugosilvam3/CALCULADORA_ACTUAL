import { ClipboardList, FileCheck2, BadgeCheck, Trophy, FileText, IdCard, Mail, ScrollText } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "../components/ui/accordion";
import { Link } from "react-router-dom";

const PASOS = [
    {
        num: "01",
        icon: ClipboardList,
        title: "Registro en línea",
        desc: "Completa el formulario de pre-inscripción con tus datos personales y la maestría de tu interés.",
    },
    {
        num: "02",
        icon: FileCheck2,
        title: "Entrega de documentos",
        desc: "Carga los requisitos académicos y personales en la plataforma de admisiones.",
    },
    {
        num: "03",
        icon: BadgeCheck,
        title: "Entrevista y admisión",
        desc: "Sostén una entrevista con el coordinador del programa y recibe tu carta de admisión.",
    },
    {
        num: "04",
        icon: Trophy,
        title: "Matrícula y arranque",
        desc: "Realiza el pago de la cuota inicial y comienza tu maestría con el inicio de cohorte.",
    },
];

const REQUISITOS = [
    { icon: ScrollText, title: "Título de tercer nivel", desc: "Registrado en SENESCYT." },
    { icon: IdCard, title: "Cédula o pasaporte", desc: "Documento vigente, ambos lados." },
    { icon: FileText, title: "Hoja de vida", desc: "Actualizada con experiencia y formación." },
    { icon: Mail, title: "Carta de motivación", desc: "Una carilla, en formato PDF." },
];

const FAQ = [
    {
        q: "¿Cuánto dura una maestría?",
        a: "La mayoría de programas tiene una duración de 4 semestres (24 meses), incluyendo el trabajo de titulación.",
    },
    {
        q: "¿Las clases son sincrónicas?",
        a: "Las maestrías en línea combinan clases sincrónicas semanales con material asincrónico disponible 24/7.",
    },
    {
        q: "¿Puedo financiar el programa?",
        a: "Sí, ofrecemos planes de financiamiento desde 6 hasta 30 meses con cuotas mensuales fijas. Usa la calculadora para simular tu plan.",
    },
    {
        q: "¿Hay descuento para egresados?",
        a: "Los egresados de UNEMI acceden a un descuento institucional sobre el valor del programa. Consulta con admisiones.",
    },
];

export default function Inscripcion() {
    return (
        <div data-testid="inscripcion-page" className="pt-32 pb-24">
            <section className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="max-w-3xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-unemi-orange-primary">
                        Proceso de admisión
                    </p>
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-unemi-blue-dark mt-3 leading-[1.05]">
                        Tu camino hacia la{" "}
                        <span className="italic text-unemi-blue-primary">maestría</span> en
                        4 pasos.
                    </h1>
                    <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed">
                        Un proceso simple, claro y diseñado para acompañarte desde la
                        pre-inscripción hasta tu primer día de clases.
                    </p>
                </div>
            </section>

            {/* TIMELINE */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 mt-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {PASOS.map((p, i) => {
                        const Icon = p.icon;
                        return (
                            <div
                                key={i}
                                data-testid={`paso-${p.num}`}
                                className="relative bg-white border border-slate-200 rounded-2xl p-6 hover:border-unemi-orange-primary/40 hover:-translate-y-1 transition-all"
                            >
                                <p className="font-heading text-5xl text-unemi-blue-primary/10 font-semibold leading-none">
                                    {p.num}
                                </p>
                                <span className="grid place-items-center w-11 h-11 rounded-xl bg-unemi-orange-primary/10 text-unemi-orange-primary mt-4">
                                    <Icon className="w-5 h-5" />
                                </span>
                                <p className="font-heading text-lg text-unemi-blue-dark mt-4">
                                    {p.title}
                                </p>
                                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                                    {p.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* REQUISITOS */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24">
                <div className="grid md:grid-cols-2 gap-10 mb-12">
                    <div>
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-unemi-orange-primary">
                            Requisitos
                        </p>
                        <h2 className="font-heading text-3xl md:text-4xl text-unemi-blue-dark mt-3">
                            Documentos que necesitas tener listos.
                        </h2>
                    </div>
                    <p className="text-slate-600 self-end">
                        Prepara estos documentos para que el proceso sea ágil. Todos se
                        cargan en formato digital a través de la plataforma de admisiones.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {REQUISITOS.map((r, i) => {
                        const Icon = r.icon;
                        return (
                            <div
                                key={i}
                                className="bg-slate-50 border border-slate-100 rounded-2xl p-6"
                            >
                                <Icon className="w-7 h-7 text-unemi-blue-primary mb-3" />
                                <p className="font-heading text-base text-unemi-blue-dark">
                                    {r.title}
                                </p>
                                <p className="text-sm text-slate-600 mt-1.5">{r.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* FAQ */}
            <section className="max-w-4xl mx-auto px-6 md:px-10 mt-24">
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-unemi-orange-primary">
                    Preguntas frecuentes
                </p>
                <h2 className="font-heading text-3xl md:text-4xl text-unemi-blue-dark mt-3 mb-8">
                    Resolvemos tus dudas.
                </h2>
                <Accordion type="single" collapsible className="space-y-3">
                    {FAQ.map((f, i) => (
                        <AccordionItem
                            key={i}
                            value={`faq-${i}`}
                            data-testid={`faq-${i}`}
                            className="bg-white border border-slate-200 rounded-2xl px-6"
                        >
                            <AccordionTrigger className="font-heading text-base text-left text-unemi-blue-dark hover:no-underline">
                                {f.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed">
                                {f.a}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>

                <div className="mt-12 text-center">
                    <Link
                        to="/contacto"
                        className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-unemi-blue-primary text-white font-bold hover:bg-unemi-blue-dark"
                    >
                        ¿Aún tienes dudas? Contáctanos
                    </Link>
                </div>
            </section>
        </div>
    );
}
