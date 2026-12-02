/**
 * Wire types generated from `contracts/openapi/dist/materia.yaml` by
 * `pnpm run api-types` (openapi-typescript). Hand-written types in this folder
 * alias these schemas; only UI-only shapes stay local.
 */
import type { components, operations, paths } from "./generated/materia";

export type { components, operations, paths };

/** A named schema of the Materia OpenAPI contract. */
export type MateriaSchema<Name extends keyof components["schemas"]> =
  components["schemas"][Name];
