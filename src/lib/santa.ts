import type { SolicitudCarta } from "@/types/carta";

export type ParametrosRespuesta = SolicitudCarta;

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

/**
 * Genera una respuesta cálida y festiva de Santa a partir de una carta.
 *
 * Punto de extensión: esta función está desacoplada y es invocada con `await`
 * en `/api/carta`, por lo que puede reemplazarse directamente por una llamada
 * asíncrona a un modelo de IA sin modificar la interfaz del endpoint ni la UI.
 */
export function generarRespuesta({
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
