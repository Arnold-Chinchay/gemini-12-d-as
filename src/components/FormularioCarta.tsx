"use client";

import { MAX_CARTA_LENGTH } from "@/lib/santa";

const SUGERENCIAS_RAPIDAS = [
  "Este año me esforcé mucho y deseo mucha salud y alegría para toda mi familia.",
  "Querido Santa, me gustaría pedir un libro de aventuras para leer en vacaciones.",
  "¿Cómo están Rodolfo y los elfos en el taller? ¡Les mando un abrazo enorme!",
  "Deseo que esta Navidad todas las casas tengan paz, abrigo y una linda cena.",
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
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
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
  const caracteresRestantes = MAX_CARTA_LENGTH - carta.length;

  function aplicarSugerencia(texto: string) {
    if (enviando) return;
    if (!carta.trim()) {
      onChangeCarta(texto.slice(0, MAX_CARTA_LENGTH));
      return;
    }
    const combinado = `${carta.trim()} ${texto}`.slice(0, MAX_CARTA_LENGTH);
    onChangeCarta(combinado);
  }

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="rounded-2xl border border-[#e5d5bf] bg-[#fffdf8] p-5 shadow-md sm:p-7"
    >
      <div className="mb-5 border-b border-[#efe3d1] pb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9e1b24]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#9e1b24]">
          ✉️ Oficina Postal del Polo Norte
        </span>
        <h2
          id="titulo-formulario"
          className="font-serif-postal mt-2.5 text-xl font-bold text-[#231915] sm:text-2xl"
        >
          Escribe tu carta para Santa
        </h2>
        <p className="mt-1 text-sm text-[#5c4b43]">
          Cuéntale quién eres, desde dónde escribes y cuáles son tus deseos para
          esta Navidad.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nombre"
              className="mb-1.5 block text-sm font-semibold text-[#231915]"
            >
              Tu nombre
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              required
              maxLength={80}
              value={nombre}
              disabled={enviando}
              onChange={(e) => onChangeNombre(e.target.value)}
              placeholder="Ej. Sofía"
              className="w-full rounded-xl border border-[#d9c5aa] bg-white px-3.5 py-2.5 text-base text-[#231915] placeholder:text-[#9a887d] focus:border-[#9e1b24] focus:outline-none focus:ring-2 focus:ring-[#9e1b24]/20 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="ciudad"
              className="mb-1.5 block text-sm font-semibold text-[#231915]"
            >
              Tu ciudad
            </label>
            <input
              id="ciudad"
              name="ciudad"
              type="text"
              required
              maxLength={80}
              value={ciudad}
              disabled={enviando}
              onChange={(e) => onChangeCiudad(e.target.value)}
              placeholder="Ej. Piura"
              className="w-full rounded-xl border border-[#d9c5aa] bg-white px-3.5 py-2.5 text-base text-[#231915] placeholder:text-[#9a887d] focus:border-[#9e1b24] focus:outline-none focus:ring-2 focus:ring-[#9e1b24]/20 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="carta"
              className="block text-sm font-semibold text-[#231915]"
            >
              Tu carta para Santa
            </label>
            <span
              className={`text-xs font-medium ${
                caracteresRestantes <= 40
                  ? "text-[#9e1b24]"
                  : "text-[#5c4b43]"
              }`}
            >
              {carta.length}/{MAX_CARTA_LENGTH} caracteres
            </span>
          </div>
          <textarea
            id="carta"
            name="carta"
            rows={5}
            required
            maxLength={MAX_CARTA_LENGTH}
            value={carta}
            disabled={enviando}
            onChange={(e) => onChangeCarta(e.target.value)}
            placeholder="Querido Santa, este año..."
            className="w-full resize-y rounded-xl border border-[#d9c5aa] bg-white px-3.5 py-3 text-base leading-relaxed text-[#231915] placeholder:text-[#9a887d] focus:border-[#9e1b24] focus:outline-none focus:ring-2 focus:ring-[#9e1b24]/20 disabled:opacity-60"
          />
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#5c4b43]">
            Sugerencias rápidas
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
              <button
                key={sugerencia}
                type="button"
                disabled={enviando}
                onClick={() => aplicarSugerencia(sugerencia)}
                className="rounded-full border border-[#d9c5aa] bg-[#faf2e4] px-3 py-1.5 text-left text-xs font-medium text-[#3b2d26] transition hover:border-[#9e1b24]/50 hover:bg-[#f4e4cb] focus:outline-none focus:ring-2 focus:ring-[#9e1b24]/30 disabled:opacity-50"
              >
                + {sugerencia}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-[#9e1b24]/30 bg-[#9e1b24]/10 px-4 py-3 text-sm font-medium text-[#7a121a]"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#9e1b24] px-5 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#7a121a] focus:outline-none focus:ring-2 focus:ring-[#9e1b24] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {enviando ? (
            <>
              <span
                aria-hidden="true"
                className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
              />
              Enviando al Polo Norte...
            </>
          ) : (
            <>🎄 Enviar carta al Polo Norte</>
          )}
        </button>
      </form>
    </section>
  );
}
