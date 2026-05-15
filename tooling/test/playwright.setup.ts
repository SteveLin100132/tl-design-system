import type { FullConfig } from "@playwright/test";

export default async function globalSetup(_config: FullConfig): Promise<void> {
  // Phase 0 keeps setup minimal and deterministic.
}
