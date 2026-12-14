import type { RegistroCarta } from "@/types/carta";

const MAX_CARTAS_EN_MEMORIA = 50;

declare global {
  var __cartasSantaStore: RegistroCarta[] | undefined;
}

function obtenerAlmacen(): RegistroCarta[] {
  if (!globalThis.__cartasSantaStore) {
    globalThis.__cartasSantaStore = [];
  }
  return globalThis.__cartasSantaStore;
}

export function agregarCarta(registro: RegistroCarta): void {
  const almacen = obtenerAlmacen();
  almacen.unshift(registro);
  if (almacen.length > MAX_CARTAS_EN_MEMORIA) {
    almacen.length = MAX_CARTAS_EN_MEMORIA;
  }
}

export function obtenerCartasRecientes(): RegistroCarta[] {
  return [...obtenerAlmacen()];
}
