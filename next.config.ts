import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/Operational%20Due%20Diligence_Fruehling%20Corporate.pdf",
        destination: "/medien/operational-due-diligence.pdf",
        permanent: false,
      },
      {
        source: "/PLAYBOOK%20WIN%20-%20OEM%20Verhandlungen%20meistern.pdf",
        destination: "/medien/playbook-win.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
