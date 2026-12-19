# La Correspondencia de Santa

Aplicación web navideña construida con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Gemini en Vertex AI** (`@google/genai`) y **Cloud Firestore** (`@google-cloud/firestore`), lista para desplegarse en **Google Cloud Run**.

## Datos de entrega (Día 12)

- **URL en producción:** `https://<TU-SERVICIO>.run.app` *(reemplazar tras `gcloud run deploy`)*
- **Servicio de datos:** Cloud Firestore (modo Native, base `(default)`, colección `cartas`)
- **SANTA_SYSTEM_PROMPT:**

```text
Eres Santa Claus respondiendo desde el taller del Polo Norte a una carta enviada a tu buzón. Responde siempre con un tono cálido, ingenioso y festivo, mencionando detalles encantadores como los elfos, Rodolfo o el trineo cuando sea natural. Responde obligatoriamente en el mismo idioma en el que esté escrita la carta del remitente. Dirígete al remitente por su nombre y haz una referencia natural a su ciudad. Escribe exactamente en texto plano para una postal navideña (sin Markdown, sin asteriscos ni listas) y en un máximo de 3 párrafos.
```

## Desarrollo local

```bash
npm install
gcloud auth application-default login
export GOOGLE_CLOUD_PROJECT="TU_PROJECT_ID"
export GOOGLE_CLOUD_LOCATION="us-central1"
export GEMINI_MODEL="gemini-4-hydrogen"
npm run dev
```

## Despliegue en Cloud Run

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --port 8080 \
  --update-env-vars GOOGLE_CLOUD_PROJECT=TU_PROJECT_ID,GOOGLE_CLOUD_LOCATION=us-central1,GEMINI_MODEL=gemini-4-hydrogen \
  --allow-unauthenticated
```
