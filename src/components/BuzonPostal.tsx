"use client";

import {
  EstampillaPoloNorte,
  IconoBuzon,
  IconoCopoNieve,
  SelloLacreSanta,
} from "@/components/IconosNavidenos";
import type { CartaReciente, RegistroCarta } from "@/types/carta";

export type PestanaBuzon = "postal" | "recientes";

interface BuzonPostalProps {
  pestanaActiva: PestanaBuzon;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  enviando: boolean;
  postalActual: RegistroCarta | null;
  cartasRecientes: CartaReciente[];
  cargandoRecientes: boolean;
  errorRecientes: string | null;
  onRecargarRecientes: () => void;
  onSeleccionarCarta: (carta: CartaReciente) => void;
}

function formatearFecha(iso: string | null): string {
  if (!iso) {
    return "Recién llegada";
  }

  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) {
    return "Hoy";
  }

  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(fecha);
}

export function BuzonPostal({
  pestanaActiva,
  onCambiarPestana,
  enviando,
  postalActual,
  cartasRecientes,
  cargandoRecientes,
  errorRecientes,
  onRecargarRecientes,
  onSeleccionarCarta,
}: BuzonPostalProps) {
  return (
    <section
      aria-labelledby="titulo-buzon"
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#d7c6b0] bg-[#fffdf9] shadow-[0_18px_45px_-22px_rgba(20,83,45,0.28)]"
    >
      <div className="border-b border-[#eadbc8] bg-[#14532d] px-5 pt-5 pb-4 text-white sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-[#fde68a]">
              <IconoBuzon className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="titulo-buzon"
                className="font-serif text-xl font-semibold tracking-tight sm:text-2xl"
              >
                Buzón Postal Navideño
              </h2>
              <p className="text-xs text-[#dcfce7]">
                Oficina Central de Correos • Polo Norte
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Secciones del buzón postal"
            className="inline-flex rounded-xl bg-[#0f3f22] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={pestanaActiva === "postal"}
              onClick={() => onCambiarPestana("postal")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                pestanaActiva === "postal"
                  ? "bg-[#fffdf9] text-[#14532d] shadow-xs"
                  : "text-[#dcfce7] hover:text-white"
              }`}
            >
              Postal de Santa
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pestanaActiva === "recientes"}
              onClick={() => onCambiarPestana("recientes")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                pestanaActiva === "recientes"
                  ? "bg-[#fffdf9] text-[#14532d] shadow-xs"
                  : "text-[#dcfce7] hover:text-white"
              }`}
            >
              <span>Cartas recientes</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                  pestanaActiva === "recientes"
                    ? "bg-[#991b1b] text-white"
                    : "bg-white/20 text-white"
                }`}
              >
                {cartasRecientes.length}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 p-5 sm:p-7">
        {pestanaActiva === "postal" ? (
          enviando ? (
            <div
              role="status"
              aria-live="polite"
              className="papel-postal flex min-h-[360px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#d97706]/50 p-6 text-center"
            >
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#fef3c7] text-[#991b1b] shadow-inner">
                <IconoCopoNieve className="h-10 w-10 animate-spin [animation-duration:5s]" />
              </div>
              <p className="mt-5 font-serif text-xl font-semibold text-[#1c1917]">
                Los elfos están entregando tu carta...
              </p>
              <p className="mt-2 max-w-sm text-sm text-[#57534e]">
                Tu sobre ya cruza las nubes hacia el taller del Polo Norte. En
                un instante llegará la postal de respuesta.
              </p>
            </div>
          ) : postalActual ? (
            <article className="papel-postal relative overflow-hidden rounded-2xl border border-[#decbb2] shadow-sm">
              <div
                className="borde-correo-aereo h-2 w-full"
                aria-hidden="true"
              />

              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-[#d6c5ae] pb-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#991b1b]/30 bg-[#fef2f2] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#991b1b]">
                      <span>Correo Aéreo • Polo Norte</span>
                    </div>
                    <p className="pt-1 text-sm font-semibold text-[#1c1917]">
                      Para: {postalActual.nombre}{" "}
                      <span className="font-normal text-[#57534e]">
                        — {postalActual.ciudad}
                      </span>
                    </p>
                    <p className="text-xs text-[#78716c]">
                      Matasellos: {formatearFecha(postalActual.createdAt)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <SelloLacreSanta className="h-12 w-12 drop-shadow-xs" />
                    <EstampillaPoloNorte className="h-16 w-14 shrink-0 drop-shadow-xs" />
                  </div>
                </div>

                <div className="mt-5 whitespace-pre-line font-serif text-[15px] leading-relaxed text-[#292524] sm:text-base">
                  {postalActual.respuesta}
                </div>

                {postalActual.carta ? (
                  <div className="mt-6 rounded-xl border border-[#eadbc8] bg-[#faf4ec]/80 p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#14532d]">
                      Tu carta enviada
                    </p>
                    <p className="mt-1 text-sm italic leading-relaxed text-[#44403c]">
                      “{postalActual.carta}”
                    </p>
                  </div>
                ) : null}
              </div>
            </article>
          ) : (
            <div className="papel-postal flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[#e7d8c3] p-6 text-center">
              <SelloLacreSanta className="h-16 w-16 opacity-90" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#1c1917]">
                Tu postal de Santa aparecerá aquí
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#57534e]">
                Redacta tu carta en el panel izquierdo y pulsa{" "}
                <span className="font-semibold text-[#991b1b]">
                  “Enviar carta al Polo Norte”
                </span>
                . Nuestros elfos mensajeros la llevarán directo al escritorio de
                Santa.
              </p>
            </div>
          )
        ) : (
          <div className="flex min-h-[360px] flex-col">
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="text-sm text-[#57534e]">
                Últimas cartas recibidas en el buzón del servidor.
              </p>
              <button
                type="button"
                onClick={onRecargarRecientes}
                disabled={cargandoRecientes}
                className="rounded-lg border border-[#d6c5ae] bg-[#faf4ec] px-3 py-1.5 text-xs font-semibold text-[#292524] transition hover:border-[#14532d] hover:text-[#14532d] disabled:opacity-50"
              >
                {cargandoRecientes ? "Actualizando..." : "Actualizar"}
              </button>
            </div>

            {errorRecientes ? (
              <div
                role="alert"
                className="rounded-xl border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm text-[#991b1b]"
              >
                {errorRecientes}
              </div>
            ) : cargandoRecientes && cartasRecientes.length === 0 ? (
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-24 animate-pulse rounded-2xl border border-[#eadbc8] bg-[#faf4ec]"
                  />
                ))}
              </div>
            ) : cartasRecientes.length === 0 ? (
              <div className="papel-postal flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#d6c5ae] p-6 text-center">
                <p className="font-serif text-lg font-semibold text-[#1c1917]">
                  El buzón aún está esperando la primera carta
                </p>
                <p className="mt-1.5 max-w-sm text-sm text-[#57534e]">
                  Sé la primera persona en enviar un mensaje al Polo Norte.
                </p>
              </div>
            ) : (
              <ul className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                {cartasRecientes.map((item) => {
                  const esSeleccionada = postalActual?.id === item.id;
                  return (
                    <li
                      key={item.id}
                      className={`rounded-2xl border p-4 transition ${
                        esSeleccionada
                          ? "border-[#991b1b]/50 bg-[#fef2f2]/40"
                          : "border-[#e7d8c3] bg-[#fdfaf5] hover:border-[#b45309]/50"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-[#1c1917]">
                            {item.nombre}{" "}
                            <span className="font-medium text-[#14532d]">
                              • {item.ciudad}
                            </span>
                          </p>
                          <p className="text-xs text-[#78716c]">
                            {formatearFecha(item.createdAt)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSeleccionarCarta(item)}
                          className="rounded-full border border-[#991b1b]/30 bg-white px-3 py-1 text-xs font-semibold text-[#991b1b] transition hover:bg-[#991b1b] hover:text-white"
                        >
                          Ver postal
                        </button>
                      </div>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#44403c]">
                        {item.respuesta}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
