import type { ChatResponseBody, ConversationStep } from "@/lib/types";

export function normalizeServiceMessage(message: string) {
  const text = message.toLowerCase();

  if (text.includes("aceite")) return "oil_change" as const;
  if (text.includes("mantención") || text.includes("mantencion")) return "maintenance" as const;
  if (text.includes("freno")) return "brakes" as const;
  if (text.includes("diagn")) return "diagnostic" as const;
  return null;
}

export function createStartResponse(): ChatResponseBody {
  return { reply: "¿Qué servicio desea realizar?", next: "await_service" };
}

export function createServiceResponse(message: string, currentStep: ConversationStep): ChatResponseBody {
  const service = normalizeServiceMessage(message);

  if (!service && currentStep === "start") return createStartResponse();

  switch (service) {
    case "oil_change":
      return {
        reply: "Perfecto. Complete los datos para recomendar aceite y filtro.",
        next: "show_oil_form",
        form: { type: "oil_change" },
      };
    case "maintenance":
      return { reply: "Indique marca, modelo y año para orientar la mantención.", next: "done" };
    case "brakes":
      return { reply: "Indique síntomas o tipo de revisión de frenos que desea realizar.", next: "done" };
    case "diagnostic":
      return { reply: "Describa la falla o testigo encendido para orientar el diagnóstico.", next: "done" };
    default:
      return { reply: "Seleccione un servicio o escriba cambio de aceite.", next: "await_service" };
  }
}
