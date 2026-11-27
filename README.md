# BEST Conseils — Site Web Institutionnel Next.js 15 + Docker

Refonte professionnelle et moderne du site du **Bureau d'Études et de Suivi des Travaux (BEST Conseils)** (`https://www.bestconseils.tn/`), réalisée selon les spécifications de `plan.md` et `planpro.md`.

## Points forts techniques & SEO
- **Stack** : Next.js 15 (App Router, `output: 'standalone'`), React 19, TypeScript strict, Tailwind CSS.
- **Identité visuelle fidèle au logo** : Bleu `#303A96` / Marine `#1B2366` et Rouge `#EB2D2E` / `#C81E24` (WCAG AA), filet bicolore, séparateurs inclinés et trame plan technique.
- **Multilingue natif FR / EN / AR (RTL)** :
  - Français à la racine (`/`, `/expertises`, `/projets`, `/contact`)
  - Anglais sous `/en/...`
  - Arabe complet en direction droite-à-gauche (`dir="rtl"`) sous `/ar/...`
- **SEO complet** : Balises `canonical`, `hreflang`, `sitemap.xml` dynamique, `robots.txt`, OpenGraph dynamique, données structurées Schema.org (`Organization`, `ProfessionalService`, `BreadcrumbList`, `FAQPage`, `Article`, `ContactPage`), et redirections **HTTP 301** de toutes les anciennes URLs WordPress.
- **Sécurité & Performance** : En-têtes HTTP de sécurité (HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy), optimisation d'images AVIF/WebP via `sharp`, validation Zod + honeypot anti-spam + rate limiting sur les routes API.

## Démarrage rapide avec Docker

```bash
# 1. Construire et démarrer le conteneur de production sur http://localhost:3000
docker compose up -d --build

# 2. Vérifier l'état et le healthcheck
docker compose ps

# 3. Voir les logs
docker compose logs -f web

# 4. Arrêter le conteneur
docker compose down
```

Pour le développement local avec rechargement à chaud (`http://localhost:3001`) :
```bash
docker compose --profile dev up web-dev
```

## Personnalisation des contenus
Les données structurées sont centralisées dans `src/data/` :
- `src/data/company.ts` : Coordonnées, chiffres clés (`KEY_FIGURES`), frise historique, outils et pôles d'équipe.
- `src/data/projects.ts` : Les 12 fiches projets (avec filtres par secteur, pays, bailleur et mission).
- `src/data/expertises.ts` : Les 16 pages d'expertise réparties en 4 familles.
- `src/data/clients.ts` : Les 9 maîtres d'ouvrage et 8 bailleurs de fonds avec leurs logos locaux (`public/images/clients/` et `public/images/donors/`).
- `src/data/articles.ts` & `src/data/careers.ts` : Actualités techniques et offres d'emploi.

## Mise en production (Email & Domaine)
Copier `.env.example` vers `.env` et renseigner `NEXT_PUBLIC_SITE_URL=https://www.bestconseils.tn` ainsi que vos identifiants SMTP si vous souhaitez relayer les formulaires (`/api/contact`, `/api/proposal`, `/api/careers`) vers votre serveur mail.
