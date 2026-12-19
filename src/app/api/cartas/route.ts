import { NextResponse, connection } from "next/server";
import { getFirestore } from "@/lib/firestore";
import type { CartaReciente } from "@/types/carta";

export async function GET() {
  await connection();

  try {
    const db = getFirestore();
    const snapshot = await db
      .collection("cartas")
      .orderBy("createdAt", "desc")
      .limit(20)
      .get();

    const cartas: CartaReciente[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" && data.nombre ? data.nombre : "Anónimo",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt: data.createdAt?.toDate
          ? data.createdAt.toDate().toISOString()
          : null,
      };
    });

    return NextResponse.json(
      { cartas },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Error leyendo cartas recientes:", error);
    return NextResponse.json(
      { error: "No pudimos abrir el buzón de cartas recientes." },
      { status: 500 }
    );
  }
}
