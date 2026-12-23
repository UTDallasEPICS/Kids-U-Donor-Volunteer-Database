/** local | stage | prod — set on migration Lambda and local .env (SEED_ENV). */
const DEMO_AND_QA_ENVS = new Set(["local", "stage"]);

export function getSeedEnv(): string {
  return (process.env.SEED_ENV ?? "local").trim().toLowerCase();
}

/** Demo fixtures and QA persona users (local/stage only). */
export function isDemoSeedAllowed(): boolean {
  return DEMO_AND_QA_ENVS.has(getSeedEnv());
}