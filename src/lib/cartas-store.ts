import { CartaRegistro } from "./santa";

const MAX_CARTAS_EN_MEMORIA = 50;

const globalForCartas = globalThis as typeof globalThis & {
  __cartasSanta?: CartaRegistro[];
};

function getStore(): CartaRegistro[] {
  if (!globalForCartas.__cartasSanta) {
    globalForCartas.__cartasSanta = [];
  }
  return globalForCartas.__cartasSanta;
}

export function agregarCarta(registro: CartaRegistro): CartaRegistro {
  const store = getStore();
  store.unshift(registro);
  if (store.length > MAX_CARTAS_EN_MEMORIA) {
    store.length = MAX_CARTAS_EN_MEMORIA;
  }
  return registro;
}

export function obtenerCartasRecientes(): CartaRegistro[] {
  return [...getStore()];
}
