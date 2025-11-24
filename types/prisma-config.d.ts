declare module "prisma/config" {
  // Minimal declarations to satisfy TypeScript when using Prisma 5.x,
  // which does not ship the prisma/config helper at runtime.
  // The CLI ignores this file, so these functions are never executed.
  export function defineConfig<TConfig>(config: TConfig): TConfig;
  export function env(name: string): string;
}
