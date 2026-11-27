import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BEST Conseils — Bureau d'Études et de Suivi des Travaux",
    short_name: 'BEST Conseils',
    description:
      "Bureau d'études techniques et de suivi des travaux en infrastructures de transport, hydraulique, VRD et bâtiment (Tunisie & Guinée).",
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#303A96',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
