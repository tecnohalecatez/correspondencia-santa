import { GoogleGenAI } from "@google/genai";
import type { SolicitudCarta } from "@/types/carta";

export type ParametrosRespuesta = SolicitudCarta;

const MODELO_POR_DEFECTO = "gemini-4-hydrogen";
const UBICACION_POR_DEFECTO = "us-central1";
const TIMEOUT_VERTEX_MS = 12_000;

const INSTRUCCION_SANTA = [
  "Eres Santa Claus respondiendo desde el taller del Polo Norte a una carta enviada a tu buzón.",
  "Responde siempre con un tono cálido, ingenioso y festivo, mencionando detalles encantadores como los elfos, Rodolfo o el trineo cuando sea natural.",
  "Responde obligatoriamente en el mismo idioma en el que esté escrita la carta del remitente.",
  "Dirígete al remitente por su nombre y haz una referencia natural a su ciudad.",
  "Escribe exactamente en texto plano para una postal navideña (sin Markdown, sin asteriscos ni listas) y en un máximo de 3 párrafos.",
].join(" ");

type PlantillaSanta = (datos: {
  nombre: string;
  ciudad: string;
  resumenCarta: string;
}) => string;

function resumirCarta(carta: string): string {
  const textoLimpio = carta.replace(/\s+/g, " ").trim();
  if (textoLimpio.length <= 95) {
    return textoLimpio;
  }
  return `${textoLimpio.slice(0, 92).trimEnd()}...`;
}

const PLANTILLAS_SANTA: readonly PlantillaSanta[] = [
  ({ nombre, ciudad, resumenCarta }) =>
    `Querido/a ${nombre},

¡Jo, jo, jo! Acabo de recibir tu carta desde ${ciudad} junto a la chimenea del Polo Norte y me ha llenado el corazón de alegría. Muchísimas gracias por tomarte el tiempo de escribirme palabras tan sinceras ("${resumenCarta}").

Los elfos del taller detuvieron un momento sus martillos y lazos dorados para escuchar tu mensaje, y todos sonrieron al saber de ti. Esta noche estuve preparando el trineo y revisando la ruta hacia ${ciudad}; Rodolfo ya tiene su nariz brillando con fuerza para guiarnos entre las nubes de diciembre.

Sigue compartiendo esa luz y bondad con quienes te rodean. ¡Muy pronto escucharás cascabeles en el cielo!

Con todo mi cariño navideño,
Santa Claus`,

  ({ nombre, ciudad, resumenCarta }) =>
    `Hola, ${nombre}, saludos nevados hasta ${ciudad}:

¡Qué emoción abrir el correo aéreo de hoy y encontrar tu carta! Agradezco de corazón cada palabra que me escribiste ("${resumenCarta}"). En el Polo Norte atesoramos muchísimo las cartas que llegan desde ${ciudad}.

Ahora mismo los elfos están envolviendo los últimos paquetes con papel rojo y canela, mientras yo doy los toques finales al trineo mágico. Rodolfo incluso asomó su nariz luminosa por la ventana del establo cuando leyó tu nombre en la lista de correspondencia especial.

Guarda siempre la ilusión de la Navidad en tu hogar y disfruta de estas fiestas rodeado/a de tus seres queridos.

Un abrazo gigante desde el Polo Norte,
Santa Claus`,

  ({ nombre, ciudad, resumenCarta }) =>
    `Estimado/a ${nombre} de ${ciudad}:

¡Mil gracias por tu hermosa carta! Me senté con una taza de chocolate caliente en mi escritorio y leí con mucha atención lo que me contaste ("${resumenCarta}"). Mensajes como el tuyo hacen que el invierno en el Polo Norte se sienta cálido y mágico.

Los elfos ya anotaron con tinta dorada tu visita en nuestro mapa de vuelos sobre ${ciudad}. El trineo está casi listo y Rodolfo encabeza los ensayos nocturnos para que nuestro viaje sea puntual, seguro y lleno de magia.

Nunca dejes de creer en los pequeños milagros de cada día. ¡Nos vemos en Nochebuena!

Con afecto festivo,
Santa Claus`,

  ({ nombre, ciudad, resumenCarta }) =>
    `¡Jo, jo, jo! Querido/a ${nombre}:

Desde las tierras nevadas del Polo Norte hasta la querida ciudad de ${ciudad}, te envío esta postal para agradecerte inmensamente por tu carta ("${resumenCarta}"). Cada renglón llegó intacto en nuestro buzón mágico.

Te cuento un secreto del taller: los elfos dejaron escapar un "¡qué bonito!" cuando leímos tu carta, y ahora trabajan con música de villancicos preparando el equipaje del trineo. Rodolfo está descansando y comiendo zanahorias dulces para iluminar el cielo de ${ciudad} en nuestro gran recorrido.

Que estas fiestas te regalen paz, risas y momentos inolvidables.

Tu amigo de siempre,
Santa Claus`,

  ({ nombre, ciudad, resumenCarta }) =>
    `Querido/a ${nombre}, hasta ${ciudad} con mucho cariño:

Gracias por enviarme tu carta al Polo Norte; leer tus pensamientos ("${resumenCarta}") ha sido el mejor regalo de mi día. Agradezco mucho tu confianza, tu entusiasmo y tu espíritu navideño.

Mientras te escribo estas líneas, los elfos revisan la brújula mágica rumbo a ${ciudad}, pulen los cascabeles del trineo y ayudan a Rodolfo a practicar sus giros luminosos sobre la nieve recién caída. Todo estará listo para nuestra travesía de Navidad.

Deseo que la alegría de esta época brille en tu vida todo el año.

Con cariño desde la Aldea de Santa,
Santa Claus`,
];

function generarRespuestaRespaldo({
  nombre,
  ciudad,
  carta,
}: ParametrosRespuesta): string {
  const indice = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  const plantilla = PLANTILLAS_SANTA[indice] ?? PLANTILLAS_SANTA[0];

  return plantilla({
    nombre: nombre.trim(),
    ciudad: ciudad.trim(),
    resumenCarta: resumirCarta(carta),
  });
}

let clienteCache: { clave: string; instancia: GoogleGenAI } | null = null;

function obtenerClienteVertexAI(project: string, location: string): GoogleGenAI {
  const clave = `${project}::${location}`;
  if (clienteCache?.clave === clave) {
    return clienteCache.instancia;
  }

  // Autentica automáticamente mediante ADC / cuenta de servicio en Google Cloud, sin API keys.
  const instancia = new GoogleGenAI({
    vertexai: true,
    project,
    location,
  });

  clienteCache = { clave, instancia };
  return instancia;
}

/**
 * Genera una respuesta cálida, ingeniosa y festiva de Santa usando Gemini en Vertex AI
 * a través del SDK oficial `@google/genai` (autenticado vía ADC / cuenta de servicio).
 * Si la configuración o la llamada a Vertex AI fallan, recurre a las plantillas locales.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: ParametrosRespuesta): Promise<string> {
  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const cartaLimpia = carta.trim();

  const project = process.env.GOOGLE_CLOUD_PROJECT?.trim();
  const location =
    process.env.GOOGLE_CLOUD_LOCATION?.trim() || UBICACION_POR_DEFECTO;
  const model = process.env.GEMINI_MODEL?.trim() || MODELO_POR_DEFECTO;

  if (!project) {
    console.warn(
      "[santa] GOOGLE_CLOUD_PROJECT no está configurado; usando plantilla de respaldo."
    );
    return generarRespuestaRespaldo({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      carta: cartaLimpia,
    });
  }

  try {
    const ai = obtenerClienteVertexAI(project, location);
    const respuesta = await ai.models.generateContent({
      model,
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Remitente: ${nombreLimpio}\nCiudad: ${ciudadLimpia}\nCarta:\n${cartaLimpia}`,
            },
          ],
        },
      ],
      config: {
        systemInstruction: INSTRUCCION_SANTA,
        temperature: 0.8,
        abortSignal: AbortSignal.timeout(TIMEOUT_VERTEX_MS),
      },
    });

    const texto = respuesta.text?.trim();
    if (texto) {
      return texto;
    }

    console.warn(
      "[santa] Vertex AI devolvió una respuesta vacía; usando plantilla de respaldo."
    );
  } catch (error) {
    console.warn(
      "[santa] Error consultando Vertex AI; usando plantilla de respaldo.",
      error instanceof Error ? error.message : error
    );
  }

  return generarRespuestaRespaldo({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    carta: cartaLimpia,
  });
}
