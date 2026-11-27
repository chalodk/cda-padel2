const receiptsUrl =
  'https://arma-cancha-mvp.vercel.app/pagos/recordatorio?token=CW5AX7GPSQYaYh63-smngCubd_sOU8ti';

export function JpMoraPagosEmbed() {
  return (
    <div className="min-h-screen bg-ink-50">
      <iframe
        src={receiptsUrl}
        title="Comprobantes torneo JP Mora"
        className="w-full h-[900px] border-0 bg-white"
      />
    </div>
  );
}
