import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const apiClient = axios.create({
    baseURL: API,
    headers: { "Content-Type": "application/json" },
});

export async function fetchMaestrias(escuela) {
    const { data } = await apiClient.get("/maestrias", {
        params: escuela ? { escuela } : {},
    });
    return data;
}

export async function fetchMaestria(pk) {
    const { data } = await apiClient.get(`/maestrias/${pk}`);
    return data;
}

export async function enviarContacto(payload) {
    const { data } = await apiClient.post("/contacto", payload);
    return data;
}

export const formatUSD = (value) =>
    new Intl.NumberFormat("es-EC", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(value || 0);

export const formatDate = (iso) => {
    if (!iso) return "-";
    const d = new Date(iso);
    return d.toLocaleDateString("es-EC", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};
