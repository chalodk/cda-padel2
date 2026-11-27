const boardUrl = import.meta.env.VITE_CAMPEONATO_URL?.trim() ?? '';

export function CampeonatoEmbed() {
  return (
    <div className="min-h-screen bg-ink-50 flex justify-center px-4 py-6">
      {boardUrl ? (
        <iframe
          src={boardUrl}
          title="Confirmados del torneo JP Mora"
          className="w-full max-w-[640px] h-[720px] border-0 rounded-2xl bg-white"
        />
      ) : (
        <p className="text-sm text-ink-500 mt-16 text-center max-w-md">
          Falta configurar VITE_CAMPEONATO_URL con la dirección pública del tablero de confirmados.
        </p>
      )}
    </div>
  );
}
