interface DeploymentConfig {
  schemaVersion: "omnium.frontend-config/v1";
  environment: "development" | "production";
  frontendOrigin: string;
  backendOrigin: string;
  tilesOrigin: string;
}

function isPublicOrigin(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && value === url.origin;
  } catch {
    return false;
  }
}

export function parseDeploymentConfig(
  value: unknown,
  browserOrigin: string,
): DeploymentConfig {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value) ||
    Object.keys(value).length !== 5 ||
    !("schemaVersion" in value) ||
    value.schemaVersion !== "omnium.frontend-config/v1" ||
    !("environment" in value) ||
    (value.environment !== "development" &&
      value.environment !== "production") ||
    !("frontendOrigin" in value) ||
    !isPublicOrigin(value.frontendOrigin) ||
    !("backendOrigin" in value) ||
    !isPublicOrigin(value.backendOrigin) ||
    !("tilesOrigin" in value) ||
    !isPublicOrigin(value.tilesOrigin)
  ) {
    throw new Error("Invalid public frontend configuration");
  }
  if (value.frontendOrigin !== browserOrigin) {
    throw new Error("Frontend configuration belongs to another origin");
  }
  return {
    schemaVersion: value.schemaVersion,
    environment: value.environment,
    frontendOrigin: value.frontendOrigin,
    backendOrigin: value.backendOrigin,
    tilesOrigin: value.tilesOrigin,
  };
}
