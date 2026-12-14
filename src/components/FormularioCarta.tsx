"use client";

import type { FormEvent } from "react";
import { IconoSobreNavideno } from "@/components/IconosNavidenos";
import { MAX_CARTA_CARACTERES } from "@/types/carta";

export interface SugerenciaCarta {
  id: string;
  etiqueta: string;
  texto: string;
}

const SUGERENCIAS_RAPIDAS: readonly SugerenciaCarta[] = [
  {
    id: "deseo",
    etiqueta: "Pedir un deseo especial",
    texto:
      "Este año deseo de corazón mucha salud, unión y alegría para toda mi familia y amigos.",
  },
  {
    id: "logros",
    etiqueta: "Contar cómo fue mi año",
    texto:
      "Me esforcé muchísimo durante todo el año, aprendí cosas nuevas y traté de ayudar siempre a los demás.",
  },
  {
    id: "renos",
    etiqueta: "Saludar a Rodolfo y los elfos",
    texto:
      "Mando un abrazo enorme a los elfos del taller y unas zanahorias mágicas para Rodolfo antes del gran viaje.",
  },
  {
    id: "gratitud",
    etiqueta: "Agradecer la Navidad",
    texto:
      "Gracias por mantener viva la magia de la Navidad y llevar ilusión a cada rincón del mundo.",
  },
];

interface FormularioCartaProps {
  nombre: string;
  ciudad: string;
  carta: string;
  enviando: boolean;
  error: string | null;
  onChangeNombre: (valor: string) => void;
  onChangeCiudad: (valor: string) => void;
  onChangeCarta: (valor: string) => void;
  onSubmit: (evento: FormEvent<HTMLFormElement>) => void;
}

export function FormularioCarta({
  nombre,
  ciudad,
  carta,
  enviando,
  error,
  onChangeNombre,
  onChangeCiudad,
  onChangeCarta,
  onSubmit,
}: FormularioCartaProps) {
  const caracteresRestantes = MAX_CARTA_CARACTERES - carta.length;
  const cercaDelLimite = caracteresRestantes <= 50;

  function aplicarSugerencia(textoSugerido: string) {
    const actual = carta.trim();

    if (!actual) {
      onChangeCarta(textoSugerido.slice(0, MAX_CARTA_CARACTERES));
      return;
    }

    if (actual.includes(textoSugerido)) {
      return;
    }

    const combinado = `${actual} ${textoSugerido}`;
    onChangeCarta(combinado.slice(0, MAX_CARTA_CARACTERES));
  }

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="relative overflow-hidden rounded-3xl border border-[#e7d8c3] bg-[#fffdf9] shadow-[0_18px_45px_-22px_rgba(120,53,15,0.28)]"
    >
      <div className="borde-correo-aereo h-2.5 w-full" aria-hidden="true" />

      <div className="p-5 sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef2f2] px-3 py-1 text-xs font-semibold tracking-wide text-[#991b1b] ring-1 ring-[#fecaca]">
              Correo Exprés del Polo Norte
            </span>
            <h2
              id="titulo-formulario"
              className="mt-2.5 font-serif text-2xl font-semibold text-[#1c1917] sm:text-3xl"
            >
              Escribe tu carta para Santa
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#57534e]">
              Completa tus datos y cuéntale a Santa qué deseas compartir esta
              Navidad.
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="campo-nombre"
                className="block text-sm font-semibold text-[#292524]"
              >
                Tu nombre
              </label>
              <input
                id="campo-nombre"
                name="nombre"
                type="text"
                required
                autoComplete="name"
                placeholder="Ej. Sofía"
                value={nombre}
                onChange={(e) => onChangeNombre(e.target.value)}
                disabled={enviando}
                className="mt-1.5 w-full rounded-xl border border-[#d6c5ae] bg-[#fdfaf5] px-4 py-2.5 text-base text-[#1c1917] placeholder:text-[#a8a29e] shadow-xs transition focus:border-[#991b1b] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#991b1b]/15 disabled:cursor-not-allowed disabled:opacity-65"
              />
            </div>

            <div>
              <label
                htmlFor="campo-ciudad"
                className="block text-sm font-semibold text-[#292524]"
              >
                Tu ciudad
              </label>
              <input
                id="campo-ciudad"
                name="ciudad"
                type="text"
                required
                autoComplete="address-level2"
                placeholder="Ej. Madrid"
                value={ciudad}
                onChange={(e) => onChangeCiudad(e.target.value)}
                disabled={enviando}
                className="mt-1.5 w-full rounded-xl border border-[#d6c5ae] bg-[#fdfaf5] px-4 py-2.5 text-base text-[#1c1917] placeholder:text-[#a8a29e] shadow-xs transition focus:border-[#991b1b] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#991b1b]/15 disabled:cursor-not-allowed disabled:opacity-65"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="campo-carta"
                className="block text-sm font-semibold text-[#292524]"
              >
                Tu carta para Santa
              </label>
              <span
                className={`text-xs font-medium tabular-nums ${
                  cercaDelLimite ? "text-[#b45309]" : "text-[#78716c]"
                }`}
              >
                {carta.length} / {MAX_CARTA_CARACTERES}
              </span>
            </div>

            <textarea
              id="campo-carta"
              name="carta"
              required
              rows={5}
              maxLength={MAX_CARTA_CARACTERES}
              placeholder="Querido Santa, este año quiero contarte..."
              value={carta}
              onChange={(e) =>
                onChangeCarta(e.target.value.slice(0, MAX_CARTA_CARACTERES))
              }
              disabled={enviando}
              className="mt-1.5 w-full resize-y rounded-xl border border-[#d6c5ae] bg-[#fdfaf5] px-4 py-3 text-base leading-relaxed text-[#1c1917] placeholder:text-[#a8a29e] shadow-xs transition focus:border-[#991b1b] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#991b1b]/15 disabled:cursor-not-allowed disabled:opacity-65"
            />

            <div className="mt-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#14532d]">
                Sugerencias rápidas
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SUGERENCIAS_RAPIDAS.map((sugerencia) => {
                  const yaIncluida = carta.includes(sugerencia.texto);
                  return (
                    <button
                      key={sugerencia.id}
                      type="button"
                      disabled={enviando}
                      onClick={() => aplicarSugerencia(sugerencia.texto)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-[#14532d]/40 disabled:cursor-not-allowed disabled:opacity-50 ${
                        yaIncluida
                          ? "border-[#14532d] bg-[#14532d] text-white"
                          : "border-[#d6c5ae] bg-[#faf4ec] text-[#292524] hover:border-[#14532d] hover:bg-[#ecfdf5] hover:text-[#14532d]"
                      }`}
                    >
                      + {sugerencia.etiqueta}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {error ? (
            <div
              role="alert"
              className="rounded-xl border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm font-medium text-[#991b1b]"
            >
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={enviando}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#991b1b] px-5 py-3.5 text-base font-semibold text-white shadow-md shadow-[#991b1b]/20 transition hover:bg-[#7f1d1d] focus:outline-none focus:ring-4 focus:ring-[#991b1b]/30 disabled:cursor-wait disabled:bg-[#991b1b]/75"
          >
            <IconoSobreNavideno className="h-5 w-5" />
            <span>
              {enviando
                ? "Enviando al Polo Norte..."
                : "Enviar carta al Polo Norte"}
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
