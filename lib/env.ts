function getOptionalEnv(name: string) {
  return process.env[name]?.trim() || "";
}

export const publicBusinessConfig = {
  name: getOptionalEnv("NEXT_PUBLIC_BUSINESS_NAME") || "Taller Mecánico",
  city: getOptionalEnv("NEXT_PUBLIC_BUSINESS_CITY") || "Chile",
  whatsapp: getOptionalEnv("NEXT_PUBLIC_WHATSAPP"),
  reviewsUrl: getOptionalEnv("NEXT_PUBLIC_GOOGLE_REVIEWS_URL") || "#",
};

export const azureConfig = {
  endpoint: getOptionalEnv("AZURE_OPENAI_ENDPOINT"),
  apiKey: getOptionalEnv("AZURE_OPENAI_KEY"),
  deployment: getOptionalEnv("AZURE_OPENAI_DEPLOYMENT"),
  apiVersion: getOptionalEnv("AZURE_OPENAI_API_VERSION"),
};

export const cosmosConfig = {
  endpoint: getOptionalEnv("COSMOS_ENDPOINT"),
  key: getOptionalEnv("COSMOS_KEY"),
  databaseId: getOptionalEnv("COSMOS_DATABASE"),
  containerId: getOptionalEnv("COSMOS_CONTAINER"),
};

export function hasAzureConfig() {
  return Boolean(
    azureConfig.endpoint && azureConfig.apiKey && azureConfig.deployment && azureConfig.apiVersion,
  );
}

export function hasCosmosConfig() {
  return Boolean(
    cosmosConfig.endpoint && cosmosConfig.key && cosmosConfig.databaseId && cosmosConfig.containerId,
  );
}
