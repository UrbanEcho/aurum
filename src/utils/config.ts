import { parseDeploymentConfig } from "@/utils/deployment-config.ts";
import { initializeEnvironment } from "@/utils/environment.ts";

interface EndpointMap {
  /** Tile streaming WebSocket (`/api/v1/ws/tiles`). */
  tileSocket: string;
  backendBase: string;
  tilesBase: string;
}

const origin = globalThis.location.origin;
// Releases are environment-neutral. Terraform owns the non-secret runtime
// document; module initialization waits for it before any client starts.
const deployment = import.meta.env.DEV
  ? null
  : await (async () => {
      const response = await fetch("/runtime-config.json", {
        cache: "no-store",
      });
      if (!response.ok)
        throw new Error("Frontend configuration is unavailable");
      return parseDeploymentConfig(await response.json(), origin);
    })();

initializeEnvironment(deployment?.environment ?? "development");

export const Config = {
  env: deployment?.environment ?? "development",
  endpoints(): EndpointMap {
    const backendBase = deployment?.backendOrigin ?? "";
    return {
      backendBase,
      tileSocket: `${(backendBase || origin).replace(/^http/, "ws")}/api/v1/ws/tiles`,
      tilesBase: deployment?.tilesOrigin ?? "",
    };
  },
};
