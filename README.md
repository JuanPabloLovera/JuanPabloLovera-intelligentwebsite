# Taller IA Mejorado

MVP de landing + asistente para taller mecánico en Chile, construido con Next.js App Router.

## Qué mantiene
- Landing principal con CTA a WhatsApp y reseñas
- Chat asistido por API
- Botones rápidos de servicio
- Flujo principal de cambio de aceite
- Integración opcional con Azure OpenAI
- Persistencia opcional en Cosmos DB

## Qué mejora
- Código separado por responsabilidades
- Validación y saneamiento de entrada
- Flujo de estados más robusto
- Mejor manejo de errores en cliente y servidor
- Persistencia desacoplada para no romper la respuesta si Cosmos falla
- UX más sólida: loading, reinicio del chat, bloqueo de doble envío, mensajes de error
- Tipos compartidos entre frontend y backend
- Accesibilidad y mantenibilidad mejores

## Requisitos
- Node.js 20+
- npm 10+

## Instalación
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Scripts
```bash
npm run dev
npm run build
npm run start
npm run typecheck
```

## Estructura
```txt
app/
  api/chat/route.ts
  globals.css
  layout.tsx
  page.tsx
components/
  assistant-chat.tsx
  hero-card.tsx
  oil-form.tsx
  service-grid.tsx
lib/
  chat-engine.ts
  env.ts
  rate-limit.ts
  recommendation.ts
  storage.ts
  types.ts
  validation.ts
```

## Nota
La recomendación sigue siendo conservadora y el propio sistema advierte que la validación final debe hacerse por patente o VIN. Si quieres precisión de catálogo real, conecta una fuente externa de compatibilidad.
