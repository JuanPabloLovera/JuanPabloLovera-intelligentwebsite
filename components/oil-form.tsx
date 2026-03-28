import type { InputHTMLAttributes } from "react";

import type { OilForm } from "@/lib/types";

type Props = {
  formData: OilForm;
  disabled?: boolean;
  onChange: (field: keyof OilForm, value: string) => void;
  onSubmit: () => void;
};

const fields: Array<{
  key: keyof OilForm;
  placeholder: string;
  full?: boolean;
  inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
}> = [
  { key: "nombre", placeholder: "Nombre" },
  { key: "telefono", placeholder: "Teléfono", inputMode: "tel" },
  { key: "patente", placeholder: "Patente" },
  { key: "marca", placeholder: "Marca" },
  { key: "modelo", placeholder: "Modelo" },
  { key: "anio", placeholder: "Año", inputMode: "numeric" },
  { key: "motor", placeholder: "Motor" },
  { key: "kilometraje", placeholder: "Kilometraje", inputMode: "numeric" },
  { key: "combustible", placeholder: "Combustible", full: true },
];

export function OilFormCard({ formData, disabled = false, onChange, onSubmit }: Props) {
  return (
    <div className="formCard">
      <div className="small" style={{ marginBottom: 10 }}>
        Complete los datos para recomendar aceite y filtro.
      </div>

      <div className="formGrid">
        {fields.map((field) => (
          <input
            key={field.key}
            className={`textInput ${field.full ? "full" : ""}`.trim()}
            placeholder={field.placeholder}
            value={formData[field.key]}
            inputMode={field.inputMode}
            onChange={(event) => onChange(field.key, event.target.value)}
            disabled={disabled}
          />
        ))}
      </div>

      <div className="ctaRow">
        <button type="button" className="sendBtn" onClick={onSubmit} disabled={disabled}>
          {disabled ? "Enviando..." : "Enviar datos"}
        </button>
      </div>
    </div>
  );
}
