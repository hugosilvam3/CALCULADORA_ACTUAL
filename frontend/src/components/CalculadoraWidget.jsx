import { useEffect, useMemo, useState } from "react";
import { Calculator, Coins, CalendarRange, ArrowRight } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { formatUSD } from "../lib/api";
import { Link } from "react-router-dom";

const PLAZOS = [6, 12, 18, 24, 30];

export default function CalculadoraWidget({ maestrias = [], variant = "hero" }) {
    const [selectedPk, setSelectedPk] = useState("");
    const [cuotaInicial, setCuotaInicial] = useState(0);
    const [plazo, setPlazo] = useState(12);

    const selected = useMemo(
        () => maestrias.find((m) => String(m.pk) === String(selectedPk)),
        [maestrias, selectedPk]
    );

    const valorPrograma =
        selected?.cohortes_inscripcion_abierta?.[0]?.valor_programa || 0;

    useEffect(() => {
        if (!selectedPk && maestrias.length > 0) {
            setSelectedPk(String(maestrias[0].pk));
        }
    }, [maestrias, selectedPk]);

    useEffect(() => {
        // Sugerencia: 20% de cuota inicial por defecto al cambiar de maestría
        if (valorPrograma) {
            setCuotaInicial(Math.round(valorPrograma * 0.2));
        }
    }, [valorPrograma]);

    const saldo = Math.max(valorPrograma - cuotaInicial, 0);
    const cuotaMensual = plazo > 0 ? saldo / plazo : 0;
    const porcentajeInicial = valorPrograma
        ? Math.min(100, Math.round((cuotaInicial / valorPrograma) * 100))
        : 0;

    const isHero = variant === "hero";

    return (
        <div
            data-testid="calculadora-widget"
            className={
                isHero
                    ? "bg-white rounded-3xl p-7 md:p-9 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45)] border border-white/40 w-full max-w-xl"
                    : "bg-white rounded-3xl p-7 md:p-9 shadow-xl border border-slate-200 w-full"
            }
        >
            <div className="flex items-center gap-3 mb-7">
                <span className="grid place-items-center w-11 h-11 rounded-2xl bg-unemi-orange-primary/10 text-unemi-orange-primary">
                    <Calculator className="w-5 h-5" />
                </span>
                <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-unemi-orange-primary">
                        Calculadora
                    </p>
                    <h3 className="font-heading text-xl text-unemi-blue-dark">
                        Tu plan de financiamiento
                    </h3>
                </div>
            </div>

            <div className="space-y-5">
                <div>
                    <Label className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 block">
                        Maestría
                    </Label>
                    <Select value={selectedPk} onValueChange={setSelectedPk}>
                        <SelectTrigger
                            data-testid="calc-maestria-select"
                            className="h-12 bg-slate-50 border-slate-200 rounded-xl text-slate-800 font-semibold"
                        >
                            <SelectValue placeholder="Selecciona una maestría" />
                        </SelectTrigger>
                        <SelectContent className="max-w-[--radix-select-trigger-width]">
                            {maestrias.map((m) => (
                                <SelectItem
                                    key={m.pk}
                                    value={String(m.pk)}
                                    data-testid={`calc-option-${m.pk}`}
                                >
                                    <span className="block truncate">
                                        {m.nombre_maestria}
                                    </span>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                        <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                            Valor programa
                        </p>
                        <p
                            data-testid="calc-valor-programa"
                            className="font-heading text-2xl font-semibold text-unemi-blue-dark mt-1 tabular-nums"
                        >
                            {formatUSD(valorPrograma)}
                        </p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                        <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                            Cohorte
                        </p>
                        <p className="font-semibold text-sm text-unemi-blue-primary mt-1.5 truncate">
                            {selected?.cohortes_inscripcion_abierta?.[0]?.cohorte || "—"}
                        </p>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-baseline mb-2">
                        <Label className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                            <Coins className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                            Cuota inicial
                        </Label>
                        <span className="text-xs font-bold text-unemi-orange-primary tabular-nums">
                            {porcentajeInicial}% del valor
                        </span>
                    </div>
                    <Input
                        data-testid="calc-cuota-inicial"
                        type="number"
                        min={0}
                        max={valorPrograma}
                        value={cuotaInicial}
                        onChange={(e) =>
                            setCuotaInicial(Math.min(Number(e.target.value || 0), valorPrograma))
                        }
                        className="h-12 bg-slate-50 border-slate-200 rounded-xl text-slate-800 font-semibold tabular-nums"
                    />
                    <Slider
                        data-testid="calc-cuota-inicial-slider"
                        min={0}
                        max={valorPrograma || 100}
                        step={50}
                        value={[cuotaInicial]}
                        onValueChange={(v) => setCuotaInicial(v[0])}
                        className="mt-3"
                    />
                </div>

                <div>
                    <Label className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 block">
                        <CalendarRange className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                        Plazo (meses)
                    </Label>
                    <div className="flex gap-2 flex-wrap">
                        {PLAZOS.map((p) => (
                            <button
                                key={p}
                                type="button"
                                data-testid={`calc-plazo-${p}`}
                                onClick={() => setPlazo(p)}
                                className={
                                    "px-4 h-10 rounded-full text-sm font-bold border transition-all " +
                                    (plazo === p
                                        ? "bg-unemi-blue-primary text-white border-unemi-blue-primary"
                                        : "bg-white text-unemi-blue-primary border-slate-200 hover:border-unemi-blue-primary")
                                }
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border-2 border-unemi-orange-primary/20 bg-gradient-to-br from-orange-50 via-white to-white p-5">
                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-unemi-orange-primary">
                        Cuota mensual estimada
                    </p>
                    <p
                        data-testid="calc-cuota-mensual"
                        className="font-heading text-4xl md:text-5xl font-semibold text-unemi-blue-dark mt-1 tabular-nums"
                    >
                        {formatUSD(cuotaMensual)}
                    </p>
                    <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-orange-200/60">
                        <div>
                            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                                Saldo a financiar
                            </p>
                            <p
                                data-testid="calc-saldo"
                                className="font-semibold text-unemi-blue-primary tabular-nums"
                            >
                                {formatUSD(saldo)}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                                Total a pagar
                            </p>
                            <p className="font-semibold text-unemi-blue-primary tabular-nums">
                                {formatUSD(valorPrograma)}
                            </p>
                        </div>
                    </div>
                </div>

                <Link
                    to={selected ? `/maestria/${selected.pk}` : "/maestrias"}
                    data-testid="calc-cta-inscribirse"
                    className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-full bg-unemi-orange-primary text-white font-bold hover:bg-unemi-orange-primary/90 shadow-lg shadow-unemi-orange-primary/30 transition-all"
                >
                    Quiero inscribirme
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
}
