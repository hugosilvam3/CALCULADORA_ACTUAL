import { useEffect, useState } from "react";
import { fetchMaestrias, enviarContacto } from "../lib/api";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../components/ui/select";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const INFO = [
    { icon: MapPin, label: "Dirección", value: "Cdla. Universitaria Km. 1.5, Milagro - Ecuador" },
    { icon: Phone, label: "Teléfono", value: "+593 4 271-5081" },
    { icon: Mail, label: "Email", value: "posgrados@unemi.edu.ec" },
    { icon: Clock, label: "Horario", value: "Lunes a viernes, 08:00 - 18:00" },
];

export default function Contacto() {
    const [maestrias, setMaestrias] = useState([]);
    const [form, setForm] = useState({
        nombre: "",
        email: "",
        telefono: "",
        maestria_interes: "",
        mensaje: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        fetchMaestrias().then((res) => setMaestrias(res.data || []));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.nombre || !form.email || !form.mensaje) {
            toast.error("Completa los campos obligatorios.");
            return;
        }
        setSubmitting(true);
        try {
            await enviarContacto(form);
            setSuccess(true);
            toast.success("Mensaje enviado. Te contactaremos pronto.");
            setForm({ nombre: "", email: "", telefono: "", maestria_interes: "", mensaje: "" });
        } catch {
            toast.error("No pudimos enviar tu mensaje. Intenta nuevamente.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div data-testid="contacto-page" className="pt-32 pb-24">
            <section className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid lg:grid-cols-5 gap-12">
                    <div className="lg:col-span-2">
                        <p className="text-xs uppercase tracking-[0.22em] font-bold text-unemi-orange-primary">
                            Contacto
                        </p>
                        <h1 className="font-heading text-4xl md:text-5xl text-unemi-blue-dark mt-3 leading-[1.05]">
                            Estamos aquí para{" "}
                            <span className="italic text-unemi-blue-primary">guiarte</span>.
                        </h1>
                        <p className="mt-5 text-base text-slate-600 leading-relaxed">
                            Cuéntanos qué maestría te interesa o resuelve cualquier duda con
                            nuestro equipo de admisiones.
                        </p>

                        <div className="mt-10 space-y-5">
                            {INFO.map((i, idx) => {
                                const Icon = i.icon;
                                return (
                                    <div
                                        key={idx}
                                        className="flex items-start gap-4 bg-white border border-slate-200 rounded-xl p-4"
                                    >
                                        <span className="grid place-items-center w-10 h-10 rounded-lg bg-unemi-orange-primary/10 text-unemi-orange-primary">
                                            <Icon className="w-4 h-4" />
                                        </span>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                                                {i.label}
                                            </p>
                                            <p className="text-sm font-semibold text-unemi-blue-dark mt-0.5">
                                                {i.value}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <form
                            data-testid="contacto-form"
                            onSubmit={handleSubmit}
                            className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm"
                        >
                            {success && (
                                <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex gap-3 items-start">
                                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                                    <div>
                                        <p className="font-bold text-green-800 text-sm">
                                            Mensaje enviado
                                        </p>
                                        <p className="text-xs text-green-700 mt-1">
                                            Un asesor te contactará en las próximas 24 horas.
                                        </p>
                                    </div>
                                </div>
                            )}
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <Label className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 block">
                                        Nombre completo *
                                    </Label>
                                    <Input
                                        data-testid="contacto-input-nombre"
                                        value={form.nombre}
                                        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                                        className="h-12 bg-slate-50 border-slate-200 rounded-xl"
                                        required
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 block">
                                        Correo electrónico *
                                    </Label>
                                    <Input
                                        data-testid="contacto-input-email"
                                        type="email"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        className="h-12 bg-slate-50 border-slate-200 rounded-xl"
                                        required
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 block">
                                        Teléfono
                                    </Label>
                                    <Input
                                        data-testid="contacto-input-telefono"
                                        value={form.telefono}
                                        onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                                        className="h-12 bg-slate-50 border-slate-200 rounded-xl"
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 block">
                                        Maestría de interés
                                    </Label>
                                    <Select
                                        value={form.maestria_interes}
                                        onValueChange={(v) => setForm({ ...form, maestria_interes: v })}
                                    >
                                        <SelectTrigger
                                            data-testid="contacto-select-maestria"
                                            className="h-12 bg-slate-50 border-slate-200 rounded-xl"
                                        >
                                            <SelectValue placeholder="Selecciona una opción" />
                                        </SelectTrigger>
                                        <SelectContent className="max-w-[--radix-select-trigger-width]">
                                            {maestrias.map((m) => (
                                                <SelectItem key={m.pk} value={m.nombre_maestria}>
                                                    <span className="block truncate">
                                                        {m.nombre_maestria}
                                                    </span>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="mt-5">
                                <Label className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2 block">
                                    Mensaje *
                                </Label>
                                <Textarea
                                    data-testid="contacto-input-mensaje"
                                    rows={5}
                                    value={form.mensaje}
                                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                                    className="bg-slate-50 border-slate-200 rounded-xl"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                data-testid="contacto-submit"
                                disabled={submitting}
                                className="mt-7 w-full h-12 inline-flex items-center justify-center gap-2 rounded-full bg-unemi-orange-primary text-white font-bold hover:bg-unemi-orange-primary/90 shadow-lg shadow-unemi-orange-primary/30 transition-all disabled:opacity-60"
                            >
                                {submitting ? "Enviando..." : "Enviar mensaje"}
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
