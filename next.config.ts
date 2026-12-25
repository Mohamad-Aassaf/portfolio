import type { NextConfig } from "next";

const config: NextConfig = {
  // Há outros projetos nas pastas acima; isto fixa a raiz neste aqui.
  turbopack: { root: __dirname },
  images: { qualities: [75, 90] },
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default config;
