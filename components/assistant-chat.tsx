"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { OilFormCard } from "@/components/oil-form";
import { ServiceGrid } from "@/components/service-grid";
import {
  INITIAL_OIL_FORM,
  type ChatMessage,
  type ChatResponseBody,
  type ConversationStep,
  type OilForm,
  type ServiceType,
} from "@/lib/types";

async function postChat(body: { step: ConversationStep; message?: string; formData?: Partial<OilForm> }) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = (await response.json()) as ChatResponseBody;
  return { ok: response.ok, data };
}

function toFriendlyError(code: string) {
  switch (code) {
    case "invalid_form":
      return "Hay datos por corregir en el formulario.";
    case "rate_limited":
      return "Se detectaron muchas solicitudes seguidas.";
    case "server_error":
      return "Ocurrió un error interno en el servidor.";
    case "network_error":
      return "No fue posible conectar con el servidor.";
    default:
      return "Ocurrió un problema al procesar la solicitud.";
  }
}

export function AssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState<ConversationStep>("start");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<OilForm>(INITIAL_OIL_FORM);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const canSend = useMemo(() => !isLoading && input.trim().length > 0, [input, isLoading]);

  useEffect(() => {
    void startConversation();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showForm, isLoading]);

  async function startConversation() {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const result = await postChat({ step: "start" });
      setMessages([{ role: "bot", content: result.data.reply }]);
      setStep(result.data.next);
      setShowForm(Boolean(result.data.form));
    } catch {
      setMessages([
        {
          role: "bot",
          content: "No fue posible iniciar el asistente. Revise la conexión e intente nuevamente.",
        },
      ]);
      setStep("start");
      setShowForm(false);
    } finally {
      setIsLoading(false);
    }
  }

  function pushUserMessage(content: string) {
    setMessages((current) => [...current, { role: "user", content }]);
  }

  function pushBotMessage(content: string) {
    setMessages((current) => [...current, { role: "bot", content }]);
  }

  function applyResponse(result: Awaited<ReturnType<typeof postChat>>) {
    pushBotMessage(result.data.reply);
    setStep(result.data.next);
    setShowForm(Boolean(result.data.form));
    setErrorMessage(result.ok ? "" : toFriendlyError(result.data.error || "request_error"));
  }

  async function sendServiceSelection(serviceLabel: string, _serviceValue: ServiceType) {
    if (isLoading) return;
    setIsLoading(true);
    setErrorMessage("");
    pushUserMessage(serviceLabel);

    try {
      const result = await postChat({
        step: step === "show_oil_form" ? "await_service" : step,
        message: serviceLabel,
      });
      applyResponse(result);
    } catch {
      pushBotMessage("No se pudo procesar la solicitud. Intente nuevamente.");
      setErrorMessage(toFriendlyError("network_error"));
    } finally {
      setIsLoading(false);
    }
  }

  async function sendMessage() {
    if (!canSend) return;

    const currentMessage = input.trim();
    setInput("");
    setIsLoading(true);
    setErrorMessage("");
    pushUserMessage(currentMessage);

    try {
      const result = await postChat({
        step: step === "show_oil_form" ? "await_service" : step,
        message: currentMessage,
      });
      applyResponse(result);
    } catch {
      pushBotMessage("No se pudo procesar la solicitud. Intente nuevamente.");
      setErrorMessage(toFriendlyError("network_error"));
    } finally {
      setIsLoading(false);
    }
  }

  async function submitForm() {
    if (isLoading) return;

    setIsLoading(true);
    setErrorMessage("");

    try {
      const result = await postChat({ step: "submit_oil_form", formData });
      applyResponse(result);
    } catch {
      pushBotMessage("No se pudo enviar el formulario. Intente nuevamente.");
      setErrorMessage(toFriendlyError("network_error"));
    } finally {
      setIsLoading(false);
    }
  }

  function resetChat() {
    setMessages([]);
    setInput("");
    setStep("start");
    setShowForm(false);
    setFormData(INITIAL_OIL_FORM);
    setErrorMessage("");
    void startConversation();
  }

  function updateFormField(field: keyof OilForm, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  return (
    <div className="card chatBox">
      <div className="chatHeader">
        <strong>Asistente del taller</strong>
        <button type="button" className="ghostBtn" onClick={resetChat} disabled={isLoading}>
          Reiniciar
        </button>
      </div>

      <ServiceGrid disabled={isLoading} onSelect={sendServiceSelection} />

      <div className="messages" aria-live="polite">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`msg ${message.role}`}>
            {message.content}
          </div>
        ))}

        {showForm && (
          <OilFormCard formData={formData} disabled={isLoading} onChange={updateFormField} onSubmit={submitForm} />
        )}

        {isLoading && <div className="msg bot">Procesando...</div>}
        <div ref={messagesEndRef} />
      </div>

      {errorMessage && <div className="small errorBanner">{errorMessage}</div>}

      <div className="inputRow">
        <input
          className="textInput"
          placeholder="Escriba aquí..."
          value={input}
          disabled={isLoading}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              void sendMessage();
            }
          }}
        />
        <button type="button" className="sendBtn" onClick={() => void sendMessage()} disabled={!canSend}>
          Enviar
        </button>
      </div>
    </div>
  );
}
