import { NextResponse, connection } from "next/server";
import { generarRespuesta } from "@/lib/santa";
import { agregarCarta, obtenerCartasRecientes } from "@/lib/store";
import { MAX_CARTA_CARACTERES, type RegistroCarta } from "@/types/carta";

function leerCampoTexto(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}

export async function GET() {
  await connection();
  const cartas = obtenerCartasRecientes();

  return NextResponse.json(
    { cartas },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  let cuerpo: unknown;

  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud no es un JSON válido." },
      { status: 400 }
    );
  }

  if (!cuerpo || typeof cuerpo !== "object" || Array.isArray(cuerpo)) {
    return NextResponse.json(
      { error: "Debes enviar un objeto con tu nombre, ciudad y carta." },
      { status: 400 }
    );
  }

  const datos = cuerpo as Record<string, unknown>;
  const nombre = leerCampoTexto(datos.nombre);
  const ciudad = leerCampoTexto(datos.ciudad);
  const carta = leerCampoTexto(datos.carta);

  if (!nombre) {
    return NextResponse.json(
      { error: "Por favor escribe tu nombre antes de enviar la carta." },
      { status: 400 }
    );
  }

  if (!ciudad) {
    return NextResponse.json(
      { error: "Por favor indica tu ciudad para que el trineo sepa dónde llegar." },
      { status: 400 }
    );
  }

  if (!carta) {
    return NextResponse.json(
      { error: "Tu carta para Santa no puede estar vacía." },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_CARACTERES) {
    return NextResponse.json(
      {
        error: `Tu carta supera el límite máximo de ${MAX_CARTA_CARACTERES} caracteres.`,
      },
      { status: 400 }
    );
  }

  const respuesta = await generarRespuesta({ nombre, ciudad, carta });

  const registro: RegistroCarta = {
    id: crypto.randomUUID(),
    nombre,
    ciudad,
    carta,
    respuesta,
    creadaEn: new Date().toISOString(),
  };

  agregarCarta(registro);

  return NextResponse.json({ carta: registro }, { status: 201 });
}
