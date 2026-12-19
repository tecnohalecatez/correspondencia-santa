export const MAX_CARTA_CARACTERES = 500;

export interface SolicitudCarta {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string | null;
}

export interface RegistroCarta {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string | null;
  carta?: string;
}
