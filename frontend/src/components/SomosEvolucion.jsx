import { BookOpen, Award, Trophy } from "lucide-react";

const ITEMS = [
    {
        icon: BookOpen,
        title: "3 modalidades",
        desc: "Estudia tu maestría en línea, presencial o semipresencial.",
    },
    {
        icon: Award,
        title: "Maestrías avaladas por SENESCYT",
        desc: "Órgano rector de la política pública de educación superior en Ecuador.",
    },
    {
        icon: Trophy,
        title: "Universidad #1",
        desc: "Con el mayor número de estudiantes en línea en Ecuador.",
    },
];

export default function SomosEvolucion() {
    return (
        <section
            data-testid="somos-evolucion"
            className="bg-white py-24"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
                <p className="text-xs uppercase tracking-[0.28em] font-bold text-unemi-orange-primary">
                    Somos Evolución
                </p>
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-unemi-blue-dark mt-4 leading-[1.05]">
                    Logra tus metas y potencia tu carrera
                </h2>
                <p className="mt-5 text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
                    Nuestros programas responden a las necesidades del mercado laboral.
                </p>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12">
                    {ITEMS.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={i}
                                className="flex flex-col items-center text-center"
                                data-testid={`evolucion-item-${i}`}
                            >
                                <div className="relative">
                                    <span className="absolute inset-0 bg-unemi-orange-primary/10 blur-2xl rounded-full" />
                                    <span className="relative grid place-items-center w-24 h-24 rounded-2xl bg-orange-50 border border-orange-100">
                                        <Icon className="w-10 h-10 text-unemi-orange-primary" strokeWidth={1.5} />
                                    </span>
                                </div>
                                <h3 className="font-heading text-2xl text-unemi-blue-dark mt-8">
                                    {item.title}
                                </h3>
                                <p className="text-slate-500 mt-4 max-w-xs leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
