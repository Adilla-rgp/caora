import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Permite abrir o servidor de desenvolvimento pela rede local (ex.: celular).
  // Apenas o hostname — sem protocolo nem porta. Só tem efeito em `next dev`.
  allowedDevOrigins: ["192.168.1.11"],
  // Projetos que saíram da vitrine: links antigos levam à página inicial.
  async redirects() {
    return [{ source: "/projetos/:slug(cosmo|histoclick)", destination: "/", permanent: false }];
  },
  turbopack: {
    // Evita que o Next use um package-lock.json de diretórios acima do projeto
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
