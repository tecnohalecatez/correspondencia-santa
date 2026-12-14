export const MAX_CARTA_CARACTERES = 500;

export interface SolicitudCarta {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface RegistroCarta extends SolicitudCarta {
  id: string;
  respuesta: string;
  creadaEn: string;
}
