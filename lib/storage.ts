import { CosmosClient } from "@azure/cosmos";

import { cosmosConfig, hasCosmosConfig } from "@/lib/env";
import type { OilForm } from "@/lib/types";

let cosmosClient: CosmosClient | null = null;

function getCosmosContainer() {
  if (!hasCosmosConfig()) return null;

  if (!cosmosClient) {
    cosmosClient = new CosmosClient({
      endpoint: cosmosConfig.endpoint,
      key: cosmosConfig.key,
    });
  }

  return cosmosClient.database(cosmosConfig.databaseId).container(cosmosConfig.containerId);
}

export async function saveInteraction(data: {
  service: string;
  formData?: OilForm;
  recommendation: string;
  recommendationSource?: string;
}) {
  const container = getCosmosContainer();
  if (!container) return { ok: false as const, skipped: true as const };

  try {
    await container.items.create({
      id: crypto.randomUUID(),
      sessionId: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...data,
    });
    return { ok: true as const, skipped: false as const };
  } catch {
    return { ok: false as const, skipped: false as const };
  }
}
