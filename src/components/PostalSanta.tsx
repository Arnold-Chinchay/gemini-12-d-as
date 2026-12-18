import { CartaRegistro } from "@/lib/santa";

interface PostalSantaProps {
  carta: CartaRegistro;
}

export function PostalSanta({ carta }: PostalSantaProps) {
  const fechaFormateada = new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(carta.createdAt));

  return (
    <article className="overflow-hidden rounded-2xl border border-[#dec8aa] bg-[#fffdf8] shadow-sm">
      <div className="borde-postal h-2.5 w-full" aria-hidden="true" />

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-[#dcc7aa] pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#1b4d3e]">
              Correo Aéreo · Polo Norte
            </p>
            <h3 className="font-serif-postal mt-1 text-lg font-bold text-[#231915]">
              Para: {carta.nombre}
            </h3>
            <p className="text-sm text-[#5c4b43]">Destino: {carta.ciudad}</p>
          </div>

          <div className="flex flex-col items-end gap-1">
            <div className="flex h-14 w-14 flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#9e1b24] bg-[#9e1b24]/5 text-center">
              <span className="text-lg leading-none" aria-hidden="true">
                🎅
              </span>
              <span className="mt-0.5 text-[9px] font-bold uppercase tracking-tight text-[#9e1b24]">
                Polo Norte
              </span>
            </div>
            <time
              dateTime={carta.createdAt}
              className="text-[11px] text-[#6d5a50]"
            >
              {fechaFormateada}
            </time>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <p className="font-serif-postal text-[15px] leading-relaxed text-[#231915] sm:text-base">
            {carta.respuesta}
          </p>

          {carta.carta && (
            <div className="rounded-xl border border-[#efe2cf] bg-[#faf3e7] p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#5c4b43]">
                Tu mensaje enviado:
              </p>
              <p className="mt-1 text-sm italic text-[#3e3029]">
                &ldquo;{carta.carta}&rdquo;
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="borde-postal h-2.5 w-full" aria-hidden="true" />
    </article>
  );
}
