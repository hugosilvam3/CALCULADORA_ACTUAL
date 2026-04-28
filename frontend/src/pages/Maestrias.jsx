import { useEffect, useState, useMemo } from "react";
import { fetchMaestrias } from "../lib/api";
import MaestriaCard from "../components/MaestriaCard";
import { Input } from "../components/ui/input";
import { Search } from "lucide-react";

export default function Maestrias() {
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
        <div data-testid="maestrias-page" className="pt-32 pb-24">
            <section className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="max-w-3xl">
                    <p className="text-xs uppercase tracking-[0.22em] font-bold text-unemi-orange-primary">
                        Catálogo · Posgrados UNEMI
                    </p>
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-unemi-blue-dark mt-3 leading-[1.05]">
                        Encuentra la{" "}
                        <span className="italic text-unemi-blue-primary">maestría</span>{" "}
                        que transformará tu carrera.
                    </h1>
                    <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed">
                        Programas acreditados, docentes con experiencia internacional y un
                        modelo flexible adaptado a tu ritmo profesional.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-3 mt-10 mb-10">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                            data-testid="maestrias-search"
                            placeholder="Buscar por nombre..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="pl-11 h-12 bg-white border-slate-200 rounded-xl"
                        />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {["TODAS", "EN LÍNEA", "PRESENCIAL"].map((mod) => (
                            <button
                                key={mod}
                                data-testid={`maestrias-filter-${mod.replace(" ", "-")}`}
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
