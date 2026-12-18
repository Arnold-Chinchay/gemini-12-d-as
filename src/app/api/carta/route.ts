import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { agregarCarta, obtenerCartasRecientes } from "@/lib/cartas-store";
import { guardarCartaEnFirestore } from "@/lib/firestore";
import { MAX_CARTA_LENGTH } from "@/lib/santa";

const MODEL_ID = "gemini-3.8-flash";
const VERTEX_PROJECT_ID = "gdp-event-dy4eli";
const VERTEX_LOCATION = "global";

const ai = new GoogleGenAI({
  vertexai: true,
  project: VERTEX_PROJECT_ID,
  location: VERTEX_LOCATION,
});

export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json({ cartas }, { status: 200 });
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser un JSON válido." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { error: "Datos de carta inválidos." },
      { status: 400 }
    );
  }

  const raw = body as Record<string, unknown>;
  const nombre = typeof raw.nombre === "string" ? raw.nombre.trim() : "";
  const ciudad = typeof raw.ciudad === "string" ? raw.ciudad.trim() : "";
  const carta = typeof raw.carta === "string" ? raw.carta.trim() : "";

  if (!nombre || !ciudad || !carta) {
    return NextResponse.json(
      {
        error:
          "Por favor completa tu nombre, tu ciudad y tu carta para Santa.",
      },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres (actual: ${carta.length}).`,
      },
      { status: 400 }
    );
  }

  try {
    const completion = await ai.models.generateContent({
      model: MODEL_ID,
      config: {
        systemInstruction:
          "Eres Santa Claus respondiendo cartas desde el Polo Norte a niños de entre 7 y 11 años. Escribe siempre en español, con un tono cálido, mágico, cercano y lleno de sabiduría amable, adecuado para su edad. Dirígete al remitente por su nombre, menciona su ciudad, agradece su carta y responde de forma personal a lo que escribió. Incluye siempre una breve reflexión o consejo sencillo sobre valores como el amor, la unión familiar, el respeto o la bondad hacia los demás, y menciona brevemente a los elfos, a Rodolfo o al trineo. Devuelve únicamente el texto de la postal en 1 o 2 párrafos breves (máximo 140 palabras), sin formato Markdown.",
      },
      contents: `Nombre del remitente: ${nombre}\nCiudad: ${ciudad}\nCarta para Santa:\n${carta}`,
    });

    const respuesta = completion.text?.trim();
    if (!respuesta) {
      return NextResponse.json(
        {
          error:
            "Santa no pudo terminar de redactar tu postal. Inténtalo nuevamente.",
        },
        { status: 502 }
      );
    }

    let id: string;
    try {
      id = await guardarCartaEnFirestore({
        nombre,
        ciudad,
        carta,
        respuesta,
      });
    } catch (firestoreError) {
      console.error("Error al guardar carta en Firestore:", firestoreError);
      id = crypto.randomUUID();
    }

    const registro = agregarCarta({
      id,
      nombre,
      ciudad,
      carta,
      respuesta,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ respuesta, carta: registro }, { status: 201 });
  } catch (error) {
    console.error("Error al generar respuesta con Vertex AI:", error);
    return NextResponse.json(
      {
        error:
          "No pudimos conectar con el taller de Santa en este momento. Inténtalo nuevamente.",
      },
      { status: 502 }
    );
  }
}
