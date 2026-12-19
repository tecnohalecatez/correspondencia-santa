# La Correspondencia de Santa — Especificación Técnica (`SPEC.md`)

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña que permite a cualquier usuario escribir una carta dirigida a Santa Claus, enviarla al Polo Norte y recibir de inmediato una postal personalizada de respuesta, además de consultar las cartas enviadas recientemente.

El proyecto está construido con una arquitectura limpia y desacoplada sobre **Next.js (App Router)**, preparado desde el inicio para ejecutarse en contenedor Docker sobre **Google Cloud Run** y pensado para evolucionar fácilmente hacia respuestas generadas por IA y persistencia en base de datos.

---

## 2. Stack técnico

| Capa | Tecnología / Configuración | Versión / Detalle |
| --- | --- | --- |
| Framework web | Next.js (App Router + Turbopack) | `16.5.1` (`output: "standalone"`, `cacheComponents: true`, `partialPrefetching: true`) |
| Biblioteca UI | React / React DOM | `19.3.1` |
| Lenguaje | TypeScript | `^5` (modo estricto) |
| Estilos | Tailwind CSS | `4.3.3` con `@tailwindcss/turbopack` |
| Tipografías | `next/font/google` | `Plus Jakarta Sans` (interfaz) y `Lora` (encabezados y postal) |
| Iconografía | SVG propios | Componentes en `src/components/IconosNavidenos.tsx` (sin librerías externas de iconos) |
| Inteligencia Artificial | `@google/genai` (`^3.9.0`) en modo Vertex AI | Autenticación vía ADC / cuenta de servicio (sin API keys), modelo por defecto `gemini-4-hydrogen` |
| Backend / API | Next.js Route Handlers | `src/app/api/carta/route.ts` (`POST`) y `src/app/api/cartas/route.ts` (`GET`) |
| Base de datos | `@google-cloud/firestore` | Cloud Firestore en modo Native (colección `cartas`, autenticación vía ADC) |
| Contenedor / Runtime | Docker multi-etapa + Node.js | `node:22-alpine`, usuario `nextjs`, escucha en `0.0.0.0:8080` |
| Calidad de código | ESLint (`eslint-config-next`) | `eslint ^10`, `eslint-config-next 16.5.1` |

---

## 3. Funcionalidades

La interfaz principal (`src/app/page.tsx` → `CorrespondenciaApp`) presenta un diseño responsivo en **dos paneles** (dos columnas en escritorio y apilados en móvil) con estética navideña cálida de alto contraste.

### 3.1 Formulario de envío (`FormularioCarta`)
- **Tres campos obligatorios:**
  - **Tu nombre** (`input[type="text"]`)
  - **Tu ciudad** (`input[type="text"]`)
  - **Tu carta para Santa** (`textarea` con límite máximo de `500` caracteres definido por `MAX_CARTA_CARACTERES`)
- **Contador de caracteres en tiempo real:** muestra `{carta.length} / 500` y resalta en tono ámbar cuando quedan 50 caracteres o menos.
- **Chips de sugerencias rápidas:** 4 botones (`"Pedir un deseo especial"`, `"Contar cómo fue mi año"`, `"Saludar a Rodolfo y los elfos"`, `"Agradecer la Navidad"`) que insertan o complementan texto en la carta respetando el límite de 500 caracteres.
- **Validación y envío:** valida en cliente y servidor que ninguno de los 3 campos esté vacío ni supere los 500 caracteres, mostrando alertas claras en español y deshabilitando los controles mientras se procesa la solicitud con el botón **"Enviar carta al Polo Norte"**.

### 3.2 Postal de Santa (`BuzonPostal` — pestaña `"Postal de Santa"`)
- **Estado inicial:** tarjeta de bienvenida invitando a enviar la primera carta.
- **Estado de carga:** al enviar una carta, muestra el mensaje **"Los elfos están entregando tu carta..."** con un copo de nieve animado durante la petición (con una pausa mínima de `650 ms` para garantizar visibilidad del estado de entrega).
- **Vista de postal física:** despliega la respuesta de Santa con borde de correo aéreo, etiqueta `Correo Aéreo • Polo Norte`, destinatario (`nombre — ciudad`), fecha de matasellos, sello de lacre rojo (`SelloLacreSanta`), estampilla del Polo Norte (`EstampillaPoloNorte`), el mensaje completo de Santa en tipografía serif y un recuadro inferior con la carta original enviada.

### 3.3 Cartas recientes (`BuzonPostal` — pestaña `"Cartas recientes"`)
- **Carga inicial y actualización:** al montar la aplicación consulta `GET /api/cartas`, actualiza la lista inmediatamente tras cada envío exitoso y ofrece un botón **"Actualizar"** para consultar de nuevo el servidor (sin polling automático).
- **Contador en pestaña:** muestra la cantidad actual de cartas recientes devueltas por Firestore (hasta 20).
- **Inspección rápida:** cada tarjeta lista remitente, ciudad, fecha/hora formateada en español (`es-ES`), extracto de la respuesta y un botón **"Ver postal"** para abrir su respuesta en la pestaña `"Postal de Santa"`.

### 3.4 Ambiente visual y nieve en el fondo (`NieveFondo`)
- **Animación sutil y no intrusiva:** el fondo muestra copos de nieve vectoriales en azul escarcha suave (`#6b9ec2`) cayendo suavemente mediante animación CSS pura (`translate3d` y `opacity`), ubicados en una capa fija no interactiva (`pointer-events-none fixed inset-0 z-0`).
- **Legibilidad garantizada:** todo el contenido principal (`CorrespondenciaApp`) se renderiza en `relative z-10`, manteniendo las tarjetas opacas del formulario y del buzón por encima de los copos para no interferir con la lectura ni el contraste del texto.
- **Rendimiento en celular y accesibilidad:** se emplea un conjunto fijo y liviano de copos (42 en escritorio y 20 visibles en móvil mediante `hidden sm:block`), sin bucles JavaScript ni `<canvas>`, y se respeta `@media (prefers-reduced-motion: reduce)` deteniendo el movimiento (dejando copos estáticos suaves) cuando el usuario prefiere movimiento reducido.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── .dockerignore                  # Excluye node_modules, .next, .git, .env*, etc. de la imagen Docker
├── .gcloudignore                  # Excluye archivos locales innecesarios al desplegar con gcloud
├── .gitignore                     # Ignora dependencias, artefactos de build y archivos .env*
├── Dockerfile                     # Build multi-etapa para Cloud Run (0.0.0.0:8080)
├── SPEC.md                        # Especificación técnica del proyecto
├── eslint.config.mjs              # Configuración ESLint (ignora .next, build y metadatos ._*)
├── next.config.ts                 # Config Next.js (output: "standalone", cacheComponents, workerThreads)
├── package.json                   # Scripts y dependencias del proyecto
├── tsconfig.json                  # Configuración TypeScript con alias @/* -> ./src/*
├── public/                        # Activos estáticos servidos por Next.js standalone
└── src/
    ├── app/
    │   ├── api/
    │   │   ├── carta/
    │   │   │   └── route.ts       # Endpoint POST /api/carta (genera con Gemini y guarda en Firestore)
    │   │   └── cartas/
    │   │       └── route.ts       # Endpoint GET /api/cartas (lee últimas 20 de Firestore)
    │   ├── favicon.ico
    │   ├── globals.css            # Estilos globales Tailwind v4, correo aéreo, papel postal y @keyframes de nieve
    │   ├── layout.tsx             # Layout raíz (lang="es", fuentes Lora y Plus Jakarta Sans)
    │   └── page.tsx               # Página principal que renderiza CorrespondenciaApp
    ├── components/
    │   ├── BuzonPostal.tsx        # Panel derecho con pestañas "Postal de Santa" y "Cartas recientes"
    │   ├── CorrespondenciaApp.tsx # Orquestación de estado, envío a API, recarga de historial y capa de nieve
    │   ├── FormularioCarta.tsx    # Panel izquierdo con formulario, chips rápidos y contador
    │   ├── IconosNavidenos.tsx    # SVGs propios (lacre, estampilla, sobre, buzón, copo de nieve)
    │   └── NieveFondo.tsx         # Animación sutil de nieve en el fondo optimizada para móvil y legibilidad
    ├── lib/
    │   ├── firestore.ts           # Singleton getFirestore() usando ADC y GOOGLE_CLOUD_PROJECT
    │   ├── santa.ts               # generarRespuesta() vía @google/genai (Vertex AI + ADC) con fallback a 5 plantillas
    │   └── store.ts               # Almacén en memoria legado (ya no usado por la API tras migrar a Firestore)
    └── types/
        └── carta.ts               # Constante MAX_CARTA_CARACTERES y tipos SolicitudCarta / RegistroCarta
```

---

## 5. Cómo correr en local

### Requisitos previos
- **Node.js 22** (o superior compatible) y **npm**.
- *(Opcional para respuestas con IA en local)* Credenciales ADC de Google Cloud (`gcloud auth application-default login`) y API de Vertex AI habilitada. Si no hay proyecto/credenciales configuradas, la app responde automáticamente usando las plantillas navideñas de respaldo.

### Variables de entorno (Vertex AI)
```bash
export GOOGLE_CLOUD_PROJECT="tu-proyecto-gcp"
export GOOGLE_CLOUD_LOCATION="us-central1"
export GEMINI_MODEL="gemini-4-hydrogen"
```
> No se utilizan API keys (`GEMINI_API_KEY`); el SDK `@google/genai` autentica mediante Application Default Credentials (ADC).

### Modo desarrollo
```bash
npm install
npm run dev
```
La aplicación quedará disponible en `http://localhost:3000`.

### Modo producción (`standalone`)
Para probar exactamente el mismo artefacto que se ejecuta en Cloud Run:
```bash
npm run build
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```
> Nota: Si el puerto `8080` está ocupado en tu máquina local, reemplaza `PORT=8080` por otro puerto disponible (por ejemplo `PORT=3000`). En `next.config.ts` está configurado `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` para ejecutar PostCSS/Tailwind sin depender de sockets locales entre procesos hijo durante el build.

### Comprobación de código
```bash
npm run lint
npx tsc --noEmit
```

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye un `Dockerfile` multi-etapa (`deps` → `builder` → `runner`) basado en `node:22-alpine` que copia `.next/standalone`, `.next/static` y `public/`, ejecuta con el usuario no privilegiado `nextjs`, expone el puerto `8080` y arranca `node server.js` escuchando en `0.0.0.0:8080`.

### Opción A: Despliegue directo desde el código fuente (recomendado)
Con Google Cloud CLI (`gcloud`) autenticado, la API `aiplatform.googleapis.com` habilitada y el rol `roles/aiplatform.user` asignado a la cuenta de servicio de Cloud Run:
```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --port 8080 \
  --set-env-vars GOOGLE_CLOUD_PROJECT=TU_PROJECT_ID,GOOGLE_CLOUD_LOCATION=us-central1,GEMINI_MODEL=gemini-4-hydrogen \
  --allow-unauthenticated
```
`.gcloudignore` evitará subir `node_modules`, `.next`, `.git` y archivos `.env*`, manteniendo el `Dockerfile` disponible para Cloud Build.

### Opción B: Construcción local de imagen y despliegue vía Artifact Registry
```bash
docker build -t REGION-docker.pkg.dev/PROJECT_ID/REPO/correspondencia-santa:latest .
docker push REGION-docker.pkg.dev/PROJECT_ID/REPO/correspondencia-santa:latest

gcloud run deploy correspondencia-santa \
  --image REGION-docker.pkg.dev/PROJECT_ID/REPO/correspondencia-santa:latest \
  --region REGION \
  --port 8080 \
  --set-env-vars GOOGLE_CLOUD_PROJECT=PROJECT_ID,GOOGLE_CLOUD_LOCATION=REGION,GEMINI_MODEL=gemini-4-hydrogen \
  --allow-unauthenticated
```

---

## 7. Decisiones tomadas

1. **Respuestas con Gemini en Vertex AI y respaldo de plantillas (`src/lib/santa.ts`):**
   - `generarRespuesta({ nombre, ciudad, carta })` es asíncrona y utiliza el SDK oficial `@google/genai` inicializado con `vertexai: true`, `project` (`GOOGLE_CLOUD_PROJECT`) y `location` (`GOOGLE_CLOUD_LOCATION`, por defecto `us-central1`), autenticando únicamente mediante ADC / cuenta de servicio sin API keys.
   - Usa el modelo definido en `GEMINI_MODEL` (por defecto `gemini-4-hydrogen`) con un `systemInstruction` que instruye a Santa a responder de forma cálida, ingeniosa y festiva, en el mismo idioma de la carta y en un máximo de 3 párrafos.
   - Si falta `GOOGLE_CLOUD_PROJECT`, fallan las credenciales o la llamada al modelo produce error/timeout (`12 s`) o respuesta vacía, recurre automáticamente a una de las 5 plantillas navideñas en español (`generarRespuestaRespaldo`).

2. **Persistencia en Cloud Firestore (`src/lib/firestore.ts`, `POST /api/carta` y `GET /api/cartas`):**
   - Cada carta enviada se guarda en la colección `cartas` de Cloud Firestore (modo Native) con `createdAt: FieldValue.serverTimestamp()`. Si la escritura en Firestore falla, el error se registra en consola y el usuario igual recibe la postal de Santa.
   - `GET /api/cartas` devuelve las 20 cartas más recientes ordenadas por `createdAt` descendente exponiendo únicamente `id`, `nombre`, `ciudad`, `respuesta` y `createdAt`.

3. **Compatibilidad dinámica con Next.js 16 `cacheComponents` (`src/app/api/carta/route.ts`):**
   - Dado que Next.js 16 habilita `cacheComponents: true`, no se utiliza `export const dynamic = "force-dynamic"`. En su lugar, `GET /api/carta` invoca `await connection()` de `next/server` antes de leer la memoria y devuelve `Cache-Control: no-store`, garantizando que el endpoint sea dinámico (`ƒ`) y nunca devuelva una lista prerenderizada en build.

4. **Límite único compartido (`src/types/carta.ts`):**
   - `MAX_CARTA_CARACTERES = 500` se comparte entre la UI (`FormularioCarta`) y la validación del backend (`POST /api/carta`).

5. **Iconografía SVG propia sin librerías externas:**
   - Todos los adornos visuales (sello de lacre, estampilla, buzón, sobre y copo de nieve) están escritos en `src/components/IconosNavidenos.tsx`, reduciendo dependencias y tamaño de la imagen Docker.

6. **Nieve de fondo en CSS puro (`src/components/NieveFondo.tsx` y `src/app/globals.css`):**
   - Se eligió animación CSS declarativa con `transform: translate3d(...)` y `opacity` sobre un máximo de 42 nodos SVG ligeros (`20` en pantallas móviles) en tono azul escarcha `#6b9ec2` (para mantener visibilidad clara sobre el fondo pergamino `#faf4ec` sin saturar), frente a soluciones basadas en `<canvas>` o JavaScript por fotograma, evitando consumo innecesario de batería/CPU en celular, asegurando que los copos queden detrás (`z-0`) de las tarjetas (`z-10`) y deteniendo su desplazamiento ante `prefers-reduced-motion: reduce`.

---

## 8. Pendientes

1. **Mejoras operativas y de calidad a futuro:**
   - Añadir pruebas unitarias y de integración (por ejemplo para `generarRespuesta`, `/api/carta` y `/api/cartas`) y pruebas E2E en navegador dentro de CI.
   - Incorporar paginación en `GET /api/cartas`, moderación adicional de contenido y control de abuso/rate limiting en `POST /api/carta` cuando la aplicación esté expuesta públicamente.
