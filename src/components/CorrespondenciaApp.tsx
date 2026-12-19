"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { BuzonPostal, type PestanaBuzon } from "@/components/BuzonPostal";
import { FormularioCarta } from "@/components/FormularioCarta";
import { IconoCopoNieve } from "@/components/IconosNavidenos";
import { NieveFondo } from "@/components/NieveFondo";
import {
  MAX_CARTA_CARACTERES,
  type CartaReciente,
  type RegistroCarta,
} from "@/types/carta";

function esperar(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function CorrespondenciaApp() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState<string | null>(null);

  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [postalActual, setPostalActual] = useState<RegistroCarta | null>(null);

  const [cartasRecientes, setCartasRecientes] = useState<CartaReciente[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [errorRecientes, setErrorRecientes] = useState<string | null>(null);

  const obtenerRecientes = useCallback(async () => {
    const respuesta = await fetch("/api/cartas", { cache: "no-store" });
    if (!respuesta.ok) {
      throw new Error("No fue posible consultar las cartas recientes.");
    }
    const datos = (await respuesta.json()) as { cartas?: CartaReciente[] };
    return Array.isArray(datos.cartas) ? datos.cartas : [];
  }, []);

  const cargarRecientes = useCallback(async () => {
    setCargandoRecientes(true);
    setErrorRecientes(null);

    try {
      const lista = await obtenerRecientes();
      setCartasRecientes(lista);
    } catch {
      setErrorRecientes(
        "No pudimos cargar las cartas recientes en este momento."
      );
    } finally {
      setCargandoRecientes(false);
    }
  }, [obtenerRecientes]);

  useEffect(() => {
    let cancelado = false;

    obtenerRecientes()
      .then((lista) => {
        if (!cancelado) {
          setCartasRecientes(lista);
          setErrorRecientes(null);
        }
      })
      .catch(() => {
        if (!cancelado) {
          setErrorRecientes(
            "No pudimos cargar las cartas recientes en este momento."
          );
        }
      })
      .finally(() => {
        if (!cancelado) {
          setCargandoRecientes(false);
        }
      });

    return () => {
      cancelado = true;
    };
  }, [obtenerRecientes]);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErrorFormulario(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio) {
      setErrorFormulario("Por favor escribe tu nombre antes de enviar la carta.");
      return;
    }

    if (!ciudadLimpia) {
      setErrorFormulario("Por favor indica tu ciudad para el envío postal.");
      return;
    }

    if (!cartaLimpia) {
      setErrorFormulario("Tu carta para Santa no puede estar vacía.");
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_CARACTERES) {
      setErrorFormulario(
        `Tu carta no puede superar los ${MAX_CARTA_CARACTERES} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const [respuestaHttp] = await Promise.all([
        fetch("/api/carta", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: nombreLimpio,
            ciudad: ciudadLimpia,
            carta: cartaLimpia,
          }),
        }),
        esperar(650),
      ]);

      const datos = (await respuestaHttp.json()) as {
        carta?: RegistroCarta;
        error?: string;
      };

      if (!respuestaHttp.ok || !datos.carta) {
        setErrorFormulario(
          datos.error ??
            "Ocurrió un problema al entregar tu carta en el Polo Norte."
        );
        return;
      }

      const nuevaPostal = datos.carta;
      setPostalActual(nuevaPostal);
      setCartasRecientes((previas) => [
        {
          id: nuevaPostal.id,
          nombre: nuevaPostal.nombre,
          ciudad: nuevaPostal.ciudad,
          respuesta: nuevaPostal.respuesta,
          createdAt: nuevaPostal.createdAt,
        },
        ...previas.filter((item) => item.id !== nuevaPostal.id).slice(0, 19),
      ]);
      setCarta("");
    } catch {
      setErrorFormulario(
        "No pudimos comunicarnos con el taller de Santa. Intenta de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  }

  function manejarSeleccionCarta(seleccionada: CartaReciente) {
    setPostalActual(seleccionada);
    setPestanaActiva("postal");
  }

  return (
    <div className="relative flex flex-1 flex-col">
      <NieveFondo />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <header className="mb-8 text-center sm:mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d97706]/35 bg-[#fffbeb] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#92400e] shadow-xs">
          <IconoCopoNieve className="h-4 w-4 text-[#b45309]" />
          <span>Temporada Navideña • Servicio Postal del Polo Norte</span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#1c1917] sm:text-5xl">
          La Correspondencia de{" "}
          <span className="text-[#991b1b]">Santa</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#57534e] sm:text-base">
          Envía tu carta directo a la aldea nevada, observa cómo los elfos la
          entregan y recibe una postal festiva personalizada desde el Polo
          Norte.
        </p>
      </header>

      <main className="grid flex-1 grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <FormularioCarta
            nombre={nombre}
            ciudad={ciudad}
            carta={carta}
            enviando={enviando}
            error={errorFormulario}
            onChangeNombre={setNombre}
            onChangeCiudad={setCiudad}
            onChangeCarta={setCarta}
            onSubmit={manejarEnvio}
          />
        </div>

        <div className="lg:col-span-6">
          <BuzonPostal
            pestanaActiva={pestanaActiva}
            onCambiarPestana={setPestanaActiva}
            enviando={enviando}
            postalActual={postalActual}
            cartasRecientes={cartasRecientes}
            cargandoRecientes={cargandoRecientes}
            errorRecientes={errorRecientes}
            onRecargarRecientes={() => void cargarRecientes()}
            onSeleccionarCarta={manejarSeleccionCarta}
          />
        </div>
      </main>

      <footer className="mt-10 border-t border-[#e7d8c3] pt-5 text-center text-xs text-[#78716c]">
        <p>
          La Correspondencia de Santa • Oficina Postal del Polo Norte • Hecho
          con espíritu navideño
        </p>
      </footer>
      </div>
    </div>
  );
}
