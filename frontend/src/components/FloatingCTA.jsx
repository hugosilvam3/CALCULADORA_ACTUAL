import { useEffect, useState } from "react";
import { Send } from "lucide-react";

/**
 * Botón flotante "Inscríbete" que aparece al hacer scroll
 * y desaparece cuando se está sobre el formulario de contacto.
 */
export default function FloatingCTA() {
    const [visible, setVisible] = useState(false);
    const [overContacto, setOverContacto] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const scrolled = window.scrollY;
            setVisible(scrolled > 600);

            // Detecta si estamos cerca del formulario de contacto
            const contacto = document.getElementById("contacto");
            if (contacto) {
                const rect = contacto.getBoundingClientRect();
                setOverContacto(rect.top < window.innerHeight && rect.bottom > 0);
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleClick = () => {
        const el = document.getElementById("contacto");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (!visible || overContacto) return null;

    return (
        <button
            type="button"
            onClick={handleClick}
            data-testid="floating-cta-inscribete"
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 inline-flex items-center gap-2 h-14 px-7 rounded-full bg-unemi-orange-primary text-white font-bold text-sm shadow-2xl shadow-unemi-orange-primary/40 hover:bg-unemi-orange-primary/90 hover:scale-105 active:scale-95 transition-all animate-fade-up"
        >
            <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
            </span>
            Inscríbete
            <Send className="w-4 h-4" />
        </button>
    );
}
