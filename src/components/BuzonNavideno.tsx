"use client";

import { CartaRegistro } from "@/lib/santa";
import { PostalSanta } from "./PostalSanta";

export type PestanaBuzon = "postal" | "recientes";

interface BuzonNavidenoProps {
  pestanaActiva: PestanaBuzon;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  enviando: boolean;
  postalActual: CartaRegistro | null;
  cartasRecientes: CartaRegistro[];
  cargandoRecientes: boolean;
  onSeleccionarCarta: (carta: CartaRegistro) => void;
}

export function BuzonNavideno({
  pestanaActiva,
  onCambiarPestana,
  enviando,
  postalActual,
  cartasRecientes,
  cargandoRecientes,
  onSeleccionarCarta,
}: BuzonNavidenoProps) {
  return (
    <section
      aria-labelledby="titulo-buzon"
      className="flex flex-col rounded-2xl border border-[#e5d5bf] bg-[#fffdf8] p-5 shadow-md sm:p-7"
    >
      <div className="mb-5 flex flex-col gap-3 border-b border-[#efe3d1] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1b4d3e]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#1b4d3e]">
            📮 Buzón Postal Navideño
          </span>
          <h2
            id="titulo-buzon"
            className="font-serif-postal mt-2 text-xl font-bold text-[#231915] sm:text-2xl"
          >
            Respuestas del Taller
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Vistas del buzón navideño"
          className="inline-flex rounded-xl border border-[#dfd0ba] bg-[#f7efe2] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={pestanaActiva === "postal"}
            onClick={() => onCambiarPestana("postal")}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              pestanaActiva === "postal"
                ? "bg-[#9e1b24] text-white shadow-sm"
                : "text-[#4a3b33] hover:text-[#231915]"
            }`}
          >
            Postal de Santa
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={pestanaActiva === "recientes"}
            onClick={() => onCambiarPestana("recientes")}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              pestanaActiva === "recientes"
                ? "bg-[#1b4d3e] text-white shadow-sm"
                : "text-[#4a3b33] hover:text-[#231915]"
            }`}
          >
            Cartas recientes ({cartasRecientes.length})
          </button>
        </div>
      </div>

      {enviando ? (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#dcc7aa] bg-[#faf3e7] p-8 text-center"
        >
          <div className="mb-4 text-4xl animate-bounce" aria-hidden="true">
            🧝‍♂️✉️
          </div>
          <p className="font-serif-postal text-lg font-bold text-[#9e1b24]">
            Los elfos están entregando tu carta...
          </p>
          <p className="mt-2 max-w-sm text-sm text-[#5c4b43]">
            Rodolfo prepara el trineo mientras Santa sella tu postal navideña.
          </p>
        </div>
      ) : pestanaActiva === "postal" ? (
        postalActual ? (
          <PostalSanta carta={postalActual} />
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#dcc7aa] bg-[#faf3e7] p-8 text-center">
            <div className="mb-3 text-4xl" aria-hidden="true">
              🎄
            </div>
            <h3 className="font-serif-postal text-lg font-bold text-[#231915]">
              Tu buzón está esperando tu carta
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#5c4b43]">
              Completa el formulario de la izquierda y presiona{" "}
              <strong className="text-[#9e1b24]">
                &ldquo;Enviar carta al Polo Norte&rdquo;
              </strong>{" "}
              para recibir aquí la postal de Santa.
            </p>
          </div>
        )
      ) : (
        <div className="space-y-3">
          {cargandoRecientes ? (
            <p className="py-10 text-center text-sm text-[#5c4b43]">
              Consultando el archivo del correo polar...
            </p>
          ) : cartasRecientes.length === 0 ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#dcc7aa] bg-[#faf3e7] p-8 text-center">
              <p className="font-serif-postal text-base font-bold text-[#231915]">
                Aún no hay cartas registradas
              </p>
              <p className="mt-1.5 text-sm text-[#5c4b43]">
                Sé la primera persona en enviar una carta al Polo Norte.
              </p>
            </div>
          ) : (
            <ul className="max-h-[460px] space-y-3 overflow-y-auto pr-1">
              {cartasRecientes.map((item) => {
                const seleccionada = postalActual?.id === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSeleccionarCarta(item)}
                      className={`w-full rounded-xl border p-4 text-left transition ${
                        seleccionada
                          ? "border-[#9e1b24] bg-[#9e1b24]/5"
                          : "border-[#e5d5bf] bg-white hover:border-[#c68b2c] hover:bg-[#faf3e7]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#231915]">
                          {item.nombre}{" "}
                          <span className="font-normal text-[#5c4b43]">
                            · {item.ciudad}
                          </span>
                        </span>
                        <span className="text-xs font-semibold text-[#1b4d3e]">
                          Ver postal →
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-sm text-[#4a3b33]">
                        {item.respuesta}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
