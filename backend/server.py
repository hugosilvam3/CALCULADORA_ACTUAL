from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="UNEMI Maestrías API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ---------------- Models ----------------
class CohorteInscripcion(BaseModel):
    cohorte: str
    fecha_inicio_inscripcion: str
    fecha_fin_inscripcion: str
    valor_programa: float


class Maestria(BaseModel):
    pk: int
    nombre_maestria: str
    modalidad: str
    ofertada: bool
    escuela: Optional[str] = None
    cohortes_inscripcion_abierta: List[CohorteInscripcion] = []


class MaestriasResponse(BaseModel):
    success: bool
    message: str
    data: List[Maestria]


class ContactoCreate(BaseModel):
    nombre: str
    email: EmailStr
    telefono: Optional[str] = None
    maestria_interes: Optional[str] = None
    escuela: Optional[str] = None
    mensaje: str


class ContactoOut(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nombre: str
    email: str
    telefono: Optional[str] = None
    maestria_interes: Optional[str] = None
    escuela: Optional[str] = None
    mensaje: str
    timestamp: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ---------------- Mock Data ----------------
MAESTRIAS_MOCK: List[dict] = [
    {
        "pk": 103,
        "nombre_maestria": "MAESTRÍA EN ENSEÑANZA DEL ESPAÑOL COMO LENGUA EXTRANJERA",
        "modalidad": "EN LÍNEA",
        "ofertada": True,
        "escuela": "educacion-comunicacion",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-04-03", "fecha_fin_inscripcion": "2026-08-21", "valor_programa": 2800.0}
        ],
    },
    {
        "pk": 102,
        "nombre_maestria": "MAESTRÍA EN FISCALIDAD INTERNACIONAL Y VALORACIÓN ADUANERA",
        "modalidad": "EN LÍNEA",
        "ofertada": True,
        "escuela": "administrativas",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-03-25", "fecha_fin_inscripcion": "2026-06-27", "valor_programa": 2900.0}
        ],
    },
    {
        "pk": 101,
        "nombre_maestria": "MAESTRÍA EN ADMINISTRACIÓN DE EMPRESAS",
        "modalidad": "EN LÍNEA",
        "ofertada": True,
        "escuela": "administrativas",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE II 2026", "fecha_inicio_inscripcion": "2026-02-15", "fecha_fin_inscripcion": "2026-05-30", "valor_programa": 3200.0}
        ],
    },
    {
        "pk": 100,
        "nombre_maestria": "MAESTRÍA EN EDUCACIÓN MENCIÓN INNOVACIÓN Y LIDERAZGO EDUCATIVO",
        "modalidad": "EN LÍNEA",
        "ofertada": True,
        "escuela": "educacion-comunicacion",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-01-10", "fecha_fin_inscripcion": "2026-04-15", "valor_programa": 2600.0}
        ],
    },
    {
        "pk": 99,
        "nombre_maestria": "MAESTRÍA EN TECNOLOGÍAS DE LA INFORMACIÓN MENCIÓN CIBERSEGURIDAD",
        "modalidad": "PRESENCIAL",
        "ofertada": True,
        "escuela": "ciencias-ingenieria",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-03-01", "fecha_fin_inscripcion": "2026-07-10", "valor_programa": 3500.0}
        ],
    },
    {
        "pk": 98,
        "nombre_maestria": "MAESTRÍA EN DERECHO PROCESAL",
        "modalidad": "PRESENCIAL",
        "ofertada": True,
        "escuela": "sociales",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-02-20", "fecha_fin_inscripcion": "2026-06-15", "valor_programa": 3100.0}
        ],
    },
    {
        "pk": 97,
        "nombre_maestria": "MAESTRÍA EN MARKETING DIGITAL Y ANALÍTICA",
        "modalidad": "EN LÍNEA",
        "ofertada": True,
        "escuela": "administrativas",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-04-15", "fecha_fin_inscripcion": "2026-08-30", "valor_programa": 2750.0}
        ],
    },
    {
        "pk": 96,
        "nombre_maestria": "MAESTRÍA EN SALUD PÚBLICA",
        "modalidad": "PRESENCIAL",
        "ofertada": True,
        "escuela": "salud",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE II 2026", "fecha_inicio_inscripcion": "2026-05-01", "fecha_fin_inscripcion": "2026-09-15", "valor_programa": 3400.0}
        ],
    },
    {
        "pk": 95,
        "nombre_maestria": "MAESTRÍA EN ENFERMERÍA EN CUIDADO AL ADULTO MAYOR",
        "modalidad": "EN LÍNEA",
        "ofertada": True,
        "escuela": "salud",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-03-10", "fecha_fin_inscripcion": "2026-07-20", "valor_programa": 2700.0}
        ],
    },
    {
        "pk": 94,
        "nombre_maestria": "MAESTRÍA EN TRABAJO SOCIAL CON MENCIÓN EN INTERVENCIÓN COMUNITARIA",
        "modalidad": "EN LÍNEA",
        "ofertada": True,
        "escuela": "sociales",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-02-05", "fecha_fin_inscripcion": "2026-05-25", "valor_programa": 2650.0}
        ],
    },
    {
        "pk": 93,
        "nombre_maestria": "MAESTRÍA EN SOFTWARE MENCIÓN INTELIGENCIA ARTIFICIAL",
        "modalidad": "EN LÍNEA",
        "ofertada": True,
        "escuela": "ciencias-ingenieria",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-04-01", "fecha_fin_inscripcion": "2026-08-10", "valor_programa": 3300.0}
        ],
    },
    {
        "pk": 92,
        "nombre_maestria": "MAESTRÍA EN COMUNICACIÓN DIGITAL",
        "modalidad": "EN LÍNEA",
        "ofertada": True,
        "escuela": "educacion-comunicacion",
        "cohortes_inscripcion_abierta": [
            {"cohorte": "COHORTE I 2026", "fecha_inicio_inscripcion": "2026-03-20", "fecha_fin_inscripcion": "2026-07-30", "valor_programa": 2750.0}
        ],
    },
]


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "UNEMI Maestrías API", "status": "ok"}


@api_router.get("/maestrias", response_model=MaestriasResponse)
async def get_maestrias(escuela: Optional[str] = None):
    """Devuelve el listado de maestrías ofertadas. Filtrable por ?escuela=slug."""
    data = MAESTRIAS_MOCK
    if escuela:
        data = [m for m in data if m.get("escuela") == escuela]
    return {
        "success": True,
        "message": "Acción realizada correctamente.",
        "data": data,
    }


@api_router.get("/escuelas")
async def get_escuelas():
    """Devuelve los slugs únicos de escuelas con su conteo de maestrías."""
    counts = {}
    for m in MAESTRIAS_MOCK:
        slug = m.get("escuela") or "sin-categoria"
        counts[slug] = counts.get(slug, 0) + 1
    return {
        "success": True,
        "data": [{"slug": k, "total_maestrias": v} for k, v in counts.items()],
    }


@api_router.get("/maestrias/{pk}", response_model=Maestria)
async def get_maestria(pk: int):
    """Devuelve el detalle de una maestría específica por pk."""
    for m in MAESTRIAS_MOCK:
        if m["pk"] == pk:
            return m
    raise HTTPException(status_code=404, detail="Maestría no encontrada")


@api_router.post("/contacto", response_model=ContactoOut)
async def crear_contacto(payload: ContactoCreate):
    """Recibe formulario de contacto / interés en maestría.
    Guarda en MongoDB y opcionalmente reenvía a Google Sheets via Apps Script webhook.
    """
    contacto = ContactoOut(**payload.model_dump())
    doc = contacto.model_dump()
    # Copia limpia para reenvío externo (sin _id que Mongo añadirá al insert)
    payload_externo = dict(doc)
    await db.contactos.insert_one(doc)

    # Reenvío opcional a Google Sheets
    webhook_url = os.environ.get("GOOGLE_SHEETS_WEBHOOK_URL", "").strip()
    if webhook_url:
        try:
            import requests as _rq
            _rq.post(webhook_url, json=payload_externo, timeout=8)
        except Exception as e:
            logger.warning(f"No se pudo reenviar contacto a Google Sheets: {e}")

    return contacto


@api_router.get("/contacto", response_model=List[ContactoOut])
async def list_contactos():
    items = await db.contactos.find({}, {"_id": 0}).to_list(500)
    return items


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
