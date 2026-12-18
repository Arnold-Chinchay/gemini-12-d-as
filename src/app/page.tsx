"use client";

import { useCallback, useEffect, useState } from "react";
import { BuzonNavideno, PestanaBuzon } from "@/components/BuzonNavideno";
import { FormularioCarta } from "@/components/FormularioCarta";
import { CartaRegistro, MAX_CARTA_LENGTH } from "@/lib/santa";

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [postalActual, setPostalActual] = useState<CartaRegistro | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaRegistro[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  const cargarCartasRecientes = useCallback(async () => {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaRegistro[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial para no bloquear el formulario
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarCartasRecientes();
  }, [cargarCartasRecientes]);

  async function manejarEnvio(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError(
        "Por favor completa tu nombre, tu ciudad y tu carta para Santa."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setError(`Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`);
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        respuesta?: string;
        carta?: CartaRegistro;
        error?: string;
      };

      if (!res.ok || !data.respuesta) {
        setError(
          data.error ?? "No pudimos entregar tu carta. Inténtalo nuevamente."
        );
        return;
      }

      const registro: CartaRegistro = data.carta ?? {
        id: crypto.randomUUID(),
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        carta: cartaLimpia,
        respuesta: data.respuesta,
        createdAt: new Date().toISOString(),
      };

      setPostalActual(registro);
      setCartasRecientes((prev) => [registro, ...prev]);
      setCarta("");
    } catch {
      setError(
        "Hubo un problema de conexión con el Polo Norte. Intenta de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  }

  function manejarCambiarPestana(pestana: PestanaBuzon) {
    setPestanaActiva(pestana);
    if (pestana === "recientes") {
      void cargarCartasRecientes();
    }
  }

  function manejarSeleccionCarta(registro: CartaRegistro) {
    setPostalActual(registro);
    setPestanaActiva("postal");
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fff4e0_0%,#fdf8f0_55%,#f6ecdc_100%)]">
      <header className="border-b border-[#e5d5bf] bg-[#7a121a] text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fde6b8]">
              ★ Servicio Postal Navideño ★
            </p>
            <h1 className="font-serif-postal mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              La Correspondencia de Santa
            </h1>
          </div>
          <p className="max-w-md text-sm text-[#fcebd2]">
            Envía tu carta directo al taller del Polo Norte y recibe una postal
            navideña al instante.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
          <FormularioCarta
            nombre={nombre}
            ciudad={ciudad}
            carta={carta}
            enviando={enviando}
            error={error}
            onChangeNombre={setNombre}
            onChangeCiudad={setCiudad}
            onChangeCarta={setCarta}
            onSubmit={manejarEnvio}
          />

          <BuzonNavideno
            pestanaActiva={pestanaActiva}
            onCambiarPestana={manejarCambiarPestana}
            enviando={enviando}
            postalActual={postalActual}
            cartasRecientes={cartasRecientes}
            cargandoRecientes={cargandoRecientes}
            onSeleccionarCarta={manejarSeleccionCarta}
          />
        </div>
      </main>
    </div>
  );
}
