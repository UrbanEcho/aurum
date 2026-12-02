import { Config } from "@/utils/config.ts";

/** Materia API origin from the deployment config. */
export const getApiBaseUrl = (): string => Config.endpoints().backendBase;
