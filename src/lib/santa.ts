export const MAX_CARTA_LENGTH = 500;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
}

export interface CartaRegistro extends CartaReciente {
  carta?: string;
}

type PlantillaSanta = (input: CartaInput) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! Querido/a ${nombre}, muchas gracias por tu hermosa carta enviada desde ${ciudad}. Aquí en el Polo Norte la recibimos junto a la chimenea mientras los elfos terminaban de envolver los últimos paquetes. Rodolfo ya tiene la nariz brillando con fuerza para guiar el trineo rumbo a ${ciudad} en Nochebuena. ¡Sigue llenando tus días de bondad y alegría! Con todo mi cariño, Santa Claus.`,

  ({ nombre, ciudad }) =>
    `¡Saludos mágicos hasta ${ciudad}, ${nombre}! Agradezco de corazón las palabras tan especiales que me escribiste en tu carta. Los elfos del taller la leyeron con una gran sonrisa y ya anotaron tu nombre en el libro dorado de esta Navidad. Muy pronto engancharemos a Rodolfo al frente del trineo para volar bajo las estrellas y llevar un pedacito de magia a ${ciudad}. ¡Feliz Navidad! Atentamente, Santa Claus.`,

  ({ nombre, ciudad }) =>
    `Querido/a ${nombre} de ${ciudad}, ¡qué alegría tan grande me dio recibir tu carta hoy! Gracias por tomarte el tiempo de escribirme con tanta ilusión. Mientras tomo un chocolate caliente, los elfos revisan los preparativos del trineo y Rodolfo practica sus giros por encima de las nubes nevadas. Guarda mucha esperanza en tu corazón porque la magia navideña pronto visitará ${ciudad}. Un abrazo enorme, Santa Claus.`,

  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! Hola, ${nombre}. Tu carta viajó desde ${ciudad} directamente hasta mi escritorio en el taller del Polo Norte, ¡y te agradezco muchísimo por tan lindo mensaje! Los elfos ya están afinando los cascabeles del trineo y Rodolfo lidera el equipo con entusiasmo para recorrer el cielo hasta ${ciudad}. Nunca dejes de creer en la bondad y en los sueños bonitos. Con afecto navideño, Santa Claus.`,

  ({ nombre, ciudad }) =>
    `Mi estimado/a ${nombre} en ${ciudad}: gracias por esta carta tan cálida que iluminó nuestra mañana nevada en el Polo Norte. Los elfos trabajan cantando villancicos mientras cargan el trineo, y Rodolfo no deja de mirar el mapa buscando el camino hacia ${ciudad}. Recuerda compartir sonrisas con quienes te rodean esta Navidad. ¡Nos vemos muy pronto bajo el árbol! Con cariño, Santa Claus.`,
];

/**
 * Genera una respuesta cálida y festiva de Santa a partir de los datos de la carta.
 * Diseñada como punto único de extensión para sustituirse en el futuro por una llamada a un modelo de IA.
 */
export function generarRespuesta(input: CartaInput): string {
  const semilla =
    input.nombre.length + input.ciudad.length + input.carta.length;
  const indice = semilla % PLANTILLAS_SANTA.length;
  return PLANTILLAS_SANTA[indice](input);
}
