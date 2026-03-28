import { publicBusinessConfig } from "@/lib/env";

export function HeroCard() {
  const waLink = publicBusinessConfig.whatsapp
    ? `https://wa.me/${publicBusinessConfig.whatsapp}`
    : "#";

  return (
    <div className="card heroCard">
      <div className="badge">Servicio mecánico con apoyo IA · {publicBusinessConfig.city}</div>
      <h1>{publicBusinessConfig.name}</h1>
      <p>
        Diagnóstico claro, atención cercana y recomendación guiada para servicios
        como cambio de aceite, mantención, frenos y revisión general.
      </p>
      <div className="ctaRow">
        <a className="btn" href={waLink} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="btn secondary" href={publicBusinessConfig.reviewsUrl} target="_blank" rel="noreferrer">Ver reseñas</a>
      </div>
    </div>
  );
}
