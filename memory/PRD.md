# PRD — UNEMI Maestrías (Réplica + Calculadora dinámica)

## Problema original
Replicar la página https://www.unemi.edu.ec/index.php/maestrias/ como base, separada en **5 landings** con un apartado de **calculadora general arriba** que permita seleccionar una maestría e ingresar la cuota inicial para calcular el financiamiento. La API real del usuario (estructura mostrada en captura: `pk`, `nombre_maestria`, `modalidad`, `ofertada`, `cohortes_inscripcion_abierta[{cohorte, fecha_inicio_inscripcion, fecha_fin_inscripcion, valor_programa}]`) se conectará después; por ahora se usan **datos mock con la misma estructura**.

## Arquitectura
- **Backend**: FastAPI (`/api` prefix) + MongoDB (Motor async). Endpoints: `/api/maestrias`, `/api/maestrias/{pk}`, `/api/contacto` (POST/GET).
- **Frontend**: React 19 + React Router 7 + Tailwind + shadcn/ui + lucide-react.
- **Diseño**: paleta institucional UNEMI (azul `#264763`, naranja `#fc7e00`, blanco), tipografías Fraunces (display) + Plus Jakarta Sans (body).

## Personas
- **Aspirante a maestría**: explora catálogo, calcula su plan de pagos, se inscribe.
- **Egresado/profesional**: busca crecimiento académico flexible.
- **Equipo de admisiones**: recibe contactos del formulario.

## Core requirements
1. **Calculadora dinámica** (hero): selector de maestría → muestra `valor_programa` → input cuota inicial + slider → botones de plazo (6/12/18/24/30 meses) → calcula cuota mensual = (valor − inicial) / plazo en tiempo real.
2. **5 landings** con navbar fijo y footer institucional compartidos:
   - `/` Home (hero + calculadora + catálogo con búsqueda y filtros)
   - `/maestrias` Catálogo completo
   - `/maestria/:id` Detalle (plan de estudios accordion + calculadora sticky)
   - `/financiamiento` Calculadora completa + ventajas
   - `/inscripcion` 4 pasos + requisitos + FAQ
   - `/contacto` Formulario + info institucional
3. **Datos mock** con estructura idéntica a la API real (8 maestrías).

## Implementado (Feb 2026)
- ✅ Backend: 4 endpoints (`/api/maestrias`, `/api/maestrias/{pk}`, `POST/GET /api/contacto`) con 8 maestrías mock.
- ✅ Frontend: 5 landings completas + componentes compartidos (Navbar, Footer, CalculadoraWidget, MaestriaCard).
- ✅ Calculadora dinámica con slider, plazos, cálculo en tiempo real y badge de % cuota inicial.
- ✅ Formulario de contacto persistido en MongoDB con validación + toast de confirmación.
- ✅ Diseño responsivo (mobile menu), tipografías Fraunces + Plus Jakarta Sans.
- ✅ Testing: 100% backend (pytest) y 100% frontend (Playwright e2e).

## Backlog (P0/P1/P2)
- **P0**: Conectar la API real del usuario (sólo cambiar `fetchMaestrias` por la URL real cuando la entregue).
- **P1**: Página individual por maestría con plan de estudios real desde la API (cuando incluya esos campos).
- **P1**: Persistencia/listado de pre-inscripciones diferenciado de contactos.
- **P2**: Descuentos automáticos para egresados (parámetro extra en calculadora).
- **P2**: Generación de PDF con el plan de financiamiento simulado.
- **P2**: Integración email (Resend/SendGrid) al recibir contacto.

## Próximas tareas
1. Recibir URL/spec de la API real del usuario y conectar.
2. Validar diseño con el usuario y ajustar copy institucional.
3. Definir si quieren panel admin para ver contactos.
