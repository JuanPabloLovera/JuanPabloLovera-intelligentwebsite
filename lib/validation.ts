import { INITIAL_OIL_FORM, type ChatRequestBody, type OilForm } from "@/lib/types";

function sanitizeText(value: unknown) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

export function sanitizeChatRequest(body: unknown): ChatRequestBody {
  if (!body || typeof body !== "object") {
    return { step: "start" };
  }

  const input = body as Record<string, unknown>;

  return {
    step: sanitizeStep(input.step),
    message: sanitizeText(input.message),
    formData: sanitizeOilForm(input.formData),
  };
}

function sanitizeStep(value: unknown) {
  const allowed = new Set(["start", "await_service", "show_oil_form", "submit_oil_form", "done"]);
  const normalized = sanitizeText(value);
  return allowed.has(normalized) ? (normalized as ChatRequestBody["step"]) : "start";
}

export function sanitizeOilForm(input: unknown): OilForm {
  const source = typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};

  return {
    nombre: sanitizeText(source.nombre),
    telefono: onlyDigits(sanitizeText(source.telefono)).slice(0, 15),
    patente: sanitizeText(source.patente).toUpperCase().slice(0, 10),
    marca: sanitizeText(source.marca),
    modelo: sanitizeText(source.modelo),
    anio: onlyDigits(sanitizeText(source.anio)).slice(0, 4),
    motor: sanitizeText(source.motor),
    kilometraje: onlyDigits(sanitizeText(source.kilometraje)).slice(0, 7),
    combustible: sanitizeText(source.combustible),
  };
}

export function validateOilForm(formData: Partial<OilForm> | undefined) {
  const sanitized = sanitizeOilForm(formData);
  const errors: string[] = [];

  if (!sanitized.marca) errors.push("La marca es obligatoria.");
  if (!sanitized.modelo) errors.push("El modelo es obligatorio.");
  if (!sanitized.anio || sanitized.anio.length !== 4) errors.push("El año debe tener 4 dígitos.");
  if (!sanitized.combustible) errors.push("El combustible es obligatorio.");

  const currentYear = new Date().getFullYear() + 1;
  const yearNumber = Number(sanitized.anio);
  if (sanitized.anio && (yearNumber < 1950 || yearNumber > currentYear)) {
    errors.push("El año ingresado no parece válido.");
  }

  if (sanitized.kilometraje && Number.isNaN(Number(sanitized.kilometraje))) {
    errors.push("El kilometraje debe ser numérico.");
  }

  return {
    isValid: errors.length === 0,
    errors,
    data: { ...INITIAL_OIL_FORM, ...sanitized },
  };
}
