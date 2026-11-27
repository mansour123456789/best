import type { NextConfig } from 'next';

const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: false,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      // Redirections HTTP 301 depuis l'ancien site WordPress (FR)
      {
        source: '/presentation',
        destination: '/entreprise/qui-sommes-nous',
        statusCode: 301,
      },
      {
        source: '/presentation/',
        destination: '/entreprise/qui-sommes-nous',
        statusCode: 301,
      },
      {
        source: '/services',
        destination: '/expertises',
        statusCode: 301,
      },
      {
        source: '/services/',
        destination: '/expertises',
        statusCode: 301,
      },
      {
        source: '/services/etude-et-coneption-des-plans',
        destination: '/expertises/etudes-et-conception',
        statusCode: 301,
      },
      {
        source: '/services/etude-et-coneption-des-plans/',
        destination: '/expertises/etudes-et-conception',
        statusCode: 301,
      },
      {
        source: '/services/etude-et-conception-des-plans',
        destination: '/expertises/etudes-et-conception',
        statusCode: 301,
      },
      {
        source: '/services/planification-et-suivi-de-chantier',
        destination: '/expertises/suivi-et-controle-de-chantier',
        statusCode: 301,
      },
      {
        source: '/services/planification-et-suivi-de-chantier/',
        destination: '/expertises/suivi-et-controle-de-chantier',
        statusCode: 301,
      },
      {
        source: '/services/nous-intervenons-pour',
        destination: '/expertises',
        statusCode: 301,
      },
      {
        source: '/services/nous-intervenons-pour/',
        destination: '/expertises',
        statusCode: 301,
      },
      {
        source: '/contactez-nous',
        destination: '/contact',
        statusCode: 301,
      },
      {
        source: '/contactez-nous/',
        destination: '/contact',
        statusCode: 301,
      },
      // Redirections HTTP 301 depuis l'ancien site WordPress (EN)
      {
        source: '/en/who-are-we',
        destination: '/en/entreprise/qui-sommes-nous',
        statusCode: 301,
      },
      {
        source: '/en/who-are-we/',
        destination: '/en/entreprise/qui-sommes-nous',
        statusCode: 301,
      },
      {
        source: '/en/services',
        destination: '/en/expertises',
        statusCode: 301,
      },
      {
        source: '/en/services/',
        destination: '/en/expertises',
        statusCode: 301,
      },
      {
        source: '/en/services/plan-study-and-design',
        destination: '/en/expertises/etudes-et-conception',
        statusCode: 301,
      },
      {
        source: '/en/services/plan-study-and-design/',
        destination: '/en/expertises/etudes-et-conception',
        statusCode: 301,
      },
      {
        source: '/en/services/site-planning-and-monitoring',
        destination: '/en/expertises/suivi-et-controle-de-chantier',
        statusCode: 301,
      },
      {
        source: '/en/services/site-planning-and-monitoring/',
        destination: '/en/expertises/suivi-et-controle-de-chantier',
        statusCode: 301,
      },
      {
        source: '/en/services/we-work-for',
        destination: '/en/expertises',
        statusCode: 301,
      },
      {
        source: '/en/services/we-work-for/',
        destination: '/en/expertises',
        statusCode: 301,
      },
      {
        source: '/en/projects',
        destination: '/en/projets',
        statusCode: 301,
      },
      {
        source: '/en/projects/',
        destination: '/en/projets',
        statusCode: 301,
      },
      {
        source: '/en/contact-us',
        destination: '/en/contact',
        statusCode: 301,
      },
      {
        source: '/en/contact-us/',
        destination: '/en/contact',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
