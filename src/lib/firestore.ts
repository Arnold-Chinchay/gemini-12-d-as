import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";
import { CartaReciente } from "./santa";

const PROJECT_ID = "gdp-event-dy4eli";
const COLECCION_CARTAS = "cartas";

const globalForFirestore = globalThis as typeof globalThis & {
  __firestoreClient?: Firestore;
};

function getFirestore(): Firestore {
  if (!globalForFirestore.__firestoreClient) {
    // Usa Application Default Credentials (ADC) sin llaves JSON ni API keys
    globalForFirestore.__firestoreClient = new Firestore({
      projectId: PROJECT_ID,
    });
  }
  return globalForFirestore.__firestoreClient;
}

export interface GuardarCartaParams {
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
}

export async function guardarCartaEnFirestore(
  params: GuardarCartaParams
): Promise<string> {
  const db = getFirestore();
  const docRef = await db.collection(COLECCION_CARTAS).add({
    nombre: params.nombre,
    ciudad: params.ciudad,
    carta: params.carta,
    respuesta: params.respuesta,
    createdAt: FieldValue.serverTimestamp(),
  });
  return docRef.id;
}

function serializarCreatedAt(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (valor instanceof Date) {
    return valor.toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date().toISOString();
}

export async function obtenerCartasRecientesFirestore(
  limite = 20
): Promise<CartaReciente[]> {
  const db = getFirestore();
  const snapshot = await db
    .collection(COLECCION_CARTAS)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt: serializarCreatedAt(data.createdAt),
    };
  });
}
