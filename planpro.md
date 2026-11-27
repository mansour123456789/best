# PLANPRO.md — Plan complet du site professionnel BEST Conseils

> **Version :** 2 (remplace la palette orange de `planmodern.md` par une palette **bleu + rouge** issue du logo)
> **Base :** `plan.md` (contenu actuel) + `planmodern.md` (benchmark mondial)
> **Date :** 26 novembre 2026
> **Objectif :** un site d'ingénierie crédible, rapide, bilingue/trilingue, avec une **navigation professionnelle**, des **sections bien séparées** et **toutes les pages nécessaires** à un site pro.

---

## 1. Identité visuelle basée sur le logo (bleu + rouge)

> ⚠️ Les codes couleur ci-dessous sont des valeurs de référence proches d'un bleu marine et d'un rouge institutionnel. **Il faut les remplacer par les valeurs exactes du logo** (pipette sur le fichier logo vectoriel ou PNG HD) avant de développer.

### 1.1 Palette

| Rôle | Nom | Hex (à ajuster au logo) | Usage |
|---|---|---|---|
| **Primaire** | Bleu marine BEST | `#0A2A5E` | Navbar, titres, sections sombres, footer |
| Primaire clair | Bleu institutionnel | `#1C4B9C` | Liens, icônes, survols, dégradés |
| **Accent** | Rouge BEST | `#C8102E` | Boutons CTA, petits traits de séparation, chiffres clés, état actif du menu |
| Rouge foncé | Rouge profond | `#9E0B23` | Survol des boutons rouges |
| Texte | Anthracite | `#1B2430` | Texte courant |
| Texte secondaire | Gris acier | `#5F6B7A` | Légendes, métadonnées |
| Bordures | Gris clair | `#D9DEE6` | Lignes, cartes |
| Fond alterné | Gris perle | `#F2F5F9` | Sections claires alternées |
| Fond | Blanc | `#FFFFFF` | Fond principal |

**Règle 70 / 25 / 5 :** 70 % blanc et gris clair · 25 % bleu · **5 % rouge seulement** (le rouge attire l'œil : on le réserve aux actions et aux repères).

Contrastes : blanc sur `#0A2A5E` et blanc sur `#C8102E` respectent WCAG AA (≈ 5,9:1 pour le rouge).

```css
:root{
  --blue-900:#0A2A5E;  --blue-700:#1C4B9C;  --blue-100:#E6EDF8;
  --red-600:#C8102E;   --red-700:#9E0B23;
  --ink:#1B2430;       --muted:#5F6B7A;     --line:#D9DEE6;
  --bg:#FFFFFF;        --bg-alt:#F2F5F9;

  --font-heading:"Manrope","Inter",system-ui,sans-serif;
  --font-body:"Inter",system-ui,sans-serif;
  --font-mono:"JetBrains Mono",ui-monospace,monospace;

  --container:1240px;  --radius:6px;
  --shadow:0 8px 24px rgba(10,42,94,.10);
  --section-y:clamp(64px,9vw,120px);
}
```

### 1.2 Logo
- Fournir le logo en **SVG** (fond transparent) + version **blanche** (pour fond bleu) + version **monochrome** + **favicon** (carré) + image de partage réseaux sociaux (1200×630)
- Taille dans la navbar : 44–52 px de haut (40 px en mode réduit au scroll)
- Zone de protection autour du logo = hauteur de la lettre « B »

### 1.3 Typographie
| Usage | Police | Graisse |
|---|---|---|
| Titres | Manrope | 700–800 |
| Texte | Inter | 400 / 500 |
| Chiffres clés, cotes, références | JetBrains Mono (ou Inter tabulaire) | 500 |
| Arabe (si activé) | IBM Plex Sans Arabic / Noto Kufi Arabic | 400–700 |

Échelle : H1 `clamp(2.5rem,5vw,4.25rem)` · H2 `2.25rem` · H3 `1.5rem` · corps `1.0625rem / 1.65`.

---

## 2. Séparation des sections (rythme visuel du site)

Un site pro se lit par **blocs nettement identifiés**. Voici le système de séparation à appliquer partout.

### 2.1 Les 6 techniques de séparation

| # | Technique | Description | Où l'utiliser |
|---|---|---|---|
| 1 | **Alternance de fonds** | Blanc → gris perle → blanc → bleu marine → blanc | Toutes les sections de la page d'accueil |
| 2 | **Étiquette de section (eyebrow)** | Petit texte capitales rouge + numéro : `01 — EXPERTISES` au-dessus du titre | Chaque section |
| 3 | **Trait rouge court** | Barre rouge 56 × 4 px sous le titre H2 | Chaque titre de section |
| 4 | **Séparateur incliné** | Coupure oblique (2–3°) entre une section claire et une section bleue | Avant « Chiffres clés » et avant le bandeau CTA |
| 5 | **Filet bicolore** | Ligne fine de 4 px : bleu à gauche, rouge à droite (reprend le logo) | Haut du header, haut du footer, entre header de page et contenu |
| 6 | **Trame « plan technique »** | Fond de grille/cotes très léger (opacité 4–6 %) | Sections sombres, bannières de pages internes |

### 2.2 Espacements
- Marge verticale entre sections : `--section-y` (64 px mobile → 120 px desktop)
- Largeur de contenu : 1240 px max ; texte long : 720 px max (confort de lecture)
- Grille 12 colonnes, gouttière 24 px (desktop) / 16 px (mobile)

### 2.3 Code de séparation (prêt à intégrer)

```css
/* Section de base */
.section{padding-block:var(--section-y)}
.section--alt{background:var(--bg-alt)}
.section--dark{background:var(--blue-900);color:#fff}

/* Eyebrow + titre + trait rouge */
.eyebrow{font:600 .8125rem/1 var(--font-heading);letter-spacing:.14em;text-transform:uppercase;color:var(--red-600)}
.section--dark .eyebrow{color:#FF6B7F}
.section__title{font:800 clamp(1.75rem,3vw,2.5rem)/1.15 var(--font-heading);margin:.6rem 0 0}
.section__title::after{content:"";display:block;width:56px;height:4px;background:var(--red-600);margin-top:16px;border-radius:2px}

/* Séparateur incliné */
.section--slant{clip-path:polygon(0 0,100% 3vw,100% 100%,0 calc(100% - 3vw));margin-block:-3vw;padding-block:calc(var(--section-y) + 3vw)}

/* Filet bicolore (logo) */
.brandline{height:4px;background:linear-gradient(90deg,var(--blue-900) 0 70%,var(--red-600) 70% 100%)}

/* Trame plan technique */
.blueprint{background-image:
  linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),
  linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);
  background-size:40px 40px}
```

---

## 3. Noms de pages (les plus professionnels)

### 3.1 Principe
Libellés **courts (1–2 mots)**, **standard du secteur** (comme Arup, Egis, SYSTRA, Arcadis), sans fautes, sans majuscules criardes. URL en minuscules, sans accents, sans mots inutiles.

### 3.2 Menu principal (7 entrées maximum)

| Ordre | FR | EN | AR | URL FR |
|---|---|---|---|---|
| 1 | **Accueil** | Home | الرئيسية | `/` |
| 2 | **Entreprise** | Company | الشركة | `/entreprise/` |
| 3 | **Expertises** | Expertise | الخبرات | `/expertises/` |
| 4 | **Projets** | Projects | المشاريع | `/projets/` |
| 5 | **Actualités** | Insights | المستجدات | `/actualites/` |
| 6 | **Carrières** | Careers | الوظائف | `/carrieres/` |
| 7 | **Contact** | Contact | اتصل بنا | `/contact/` |
| CTA | **Demander une offre** | Request a proposal | اطلب عرضاً | `/contact/demande-d-offre/` |

### 3.3 Renommage des pages actuelles

| Page actuelle | Nouveau nom | Nouvelle URL |
|---|---|---|
| Présentation | **Qui sommes-nous** | `/entreprise/qui-sommes-nous/` |
| Services | **Expertises** | `/expertises/` |
| ÉTUDE ET CONEPTION DES PLANS | **Études et conception** | `/expertises/etudes-et-conception/` |
| NOUS INTERVENONS POUR | **Domaines d'intervention** (éclaté en pages d'expertise) | `/expertises/…` |
| PLANIFICATION ET SUIVI DE CHANTIER | **Suivi et contrôle de chantier** | `/expertises/suivi-et-controle-de-chantier/` |
| Projets | **Projets** (portfolio rempli) | `/projets/` |
| Contactez nous | **Contact** | `/contact/` |

> Toutes les anciennes URL redirigent en **301** vers les nouvelles.

### 3.4 Sous-menu « Entreprise »
| FR | URL |
|---|---|
| Qui sommes-nous | `/entreprise/qui-sommes-nous/` |
| Notre équipe | `/entreprise/equipe/` |
| Démarche qualité | `/entreprise/qualite/` |
| Moyens et outils | `/entreprise/moyens-et-outils/` |
| Réseau de partenaires | `/entreprise/partenaires/` |
| Clients et bailleurs de fonds | `/entreprise/clients-et-bailleurs/` |
| BEST Conseils Guinée | `/entreprise/guinee/` |

### 3.5 Sous-menu « Expertises » (groupé en 4 colonnes)

**Infrastructures de transport**
| Page | URL |
|---|---|
| Routes et autoroutes | `/expertises/routes-et-autoroutes/` |
| Ouvrages d'art | `/expertises/ouvrages-d-art/` |
| Aéroports | `/expertises/aeroports/` |
| Ports | `/expertises/ports/` |
| Chemins de fer | `/expertises/chemins-de-fer/` |

**Eau et environnement**
| Page | URL |
|---|---|
| Hydrologie et hydraulique | `/expertises/hydrologie-et-hydraulique/` |
| Études environnementales | `/expertises/etudes-environnementales/` |
| Études économiques | `/expertises/etudes-economiques/` |

**Aménagement et bâtiment**
| Page | URL |
|---|---|
| Aménagement urbain et VRD | `/expertises/amenagement-urbain-et-vrd/` |
| Routes rurales | `/expertises/routes-rurales/` |
| Structures de bâtiments | `/expertises/structures-de-batiments/` |

**Missions**
| Page | URL |
|---|---|
| Études et conception | `/expertises/etudes-et-conception/` |
| Suivi et contrôle de chantier | `/expertises/suivi-et-controle-de-chantier/` |
| Assistance technique et pilotage | `/expertises/assistance-technique-et-pilotage/` |
| Diagnostics et expertises | `/expertises/diagnostics-et-expertises/` |
| Formation | `/expertises/formation/` |

---

## 4. Navbar professionnelle

### 4.1 Structure (3 niveaux)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ BARRE UTILITAIRE (fond bleu marine, 40 px, texte blanc 13 px)                │
│ ☎ +216 70 732 651   ✉ bestconseils@bestconseils.tn      in  FR | EN | AR     │
├──────────────────────────────────────────────────────────────────────────────┤
│ BARRE PRINCIPALE (fond blanc, 80 px → 64 px au scroll, ombre légère)         │
│ [LOGO]   Entreprise ▾  Expertises ▾  Projets  Actualités  Carrières  Contact │
│                                                    🔍   [ Demander une offre ]│
├──────────────────────────────────────────────────────────────────────────────┤
│ FILET BICOLORE 4 px : ████████████████████████████████████▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │
│                                                  (bleu 70 % | rouge 30 %)    │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Méga-menu « Expertises » (ouvert au survol / clic)

```
┌───────────────────────────────────────────────────────────────────────────────┐
│  TRANSPORT            EAU & ENVIRONNEMENT     AMÉNAGEMENT & BÂTIMENT   MISSIONS │
│  Routes et autoroutes Hydrologie/hydraulique  Aménagement urbain/VRD   Études et conception │
│  Ouvrages d'art       Études environnement.   Routes rurales            Suivi et contrôle     │
│  Aéroports            Études économiques      Structures de bâtiments   Assistance technique  │
│  Ports                                                                  Diagnostics/expertises│
│  Chemins de fer                                                         Formation             │
│ ───────────────────────────────────────────────────────────────────────────── │
│  [Photo projet à la une]  « Découvrez nos projets »  →    [Voir toutes les expertises] │
└───────────────────────────────────────────────────────────────────────────────┘
```

### 4.3 Menu « Entreprise » (liste simple, 2 colonnes)
Qui sommes-nous · Notre équipe · Démarche qualité · Moyens et outils · Réseau de partenaires · Clients et bailleurs · BEST Conseils Guinée

### 4.4 Comportement et design

| Élément | Spécification |
|---|---|
| Position | `sticky` ; la barre utilitaire disparaît au scroll, la barre principale se réduit (80 → 64 px) |
| Sur le hero | Option : navbar transparente avec texte blanc, puis blanche au scroll |
| Liens | Inter 15 px / 600, bleu marine ; **survol** : soulignement rouge 2 px qui glisse de gauche à droite ; **page active** : soulignement rouge permanent + texte bleu |
| Bouton CTA | Rouge `#C8102E`, texte blanc, 44 px de haut, angles 6 px ; survol rouge foncé |
| Méga-menu | Ouverture 150 ms, fond blanc, ombre `--shadow`, filet rouge de 3 px en haut, fermeture avec `Échap` |
| Recherche | Icône loupe → champ plein écran (pages, projets, expertises) |
| Langues | Codes **FR · EN · AR** (pas de drapeaux) ; la langue active en gras |
| Fil d'Ariane | Sous la bannière des pages internes : `Accueil › Expertises › Routes et autoroutes` |

### 4.5 Version mobile (< 1024 px)
- Barre : logo à gauche, bouton « Demander une offre » compact + icône burger à droite
- **Tiroir plein écran** bleu marine : accordéons (Entreprise, Expertises), liens en 18 px, zone tactile ≥ 48 px
- Pied du tiroir : téléphone cliquable, email, WhatsApp, sélecteur de langue, LinkedIn
- Barre d'actions collante en bas de l'écran (mobile) : **Appeler · WhatsApp · Offre**

### 4.6 Accessibilité de la navigation
- Lien « Aller au contenu » en premier
- `<nav aria-label="Principal">`, `aria-expanded` sur les menus, navigation complète au clavier (Tab, flèches, Échap)
- Focus visible (contour bleu 2 px + décalage), cibles tactiles ≥ 44 px

### 4.7 Squelette HTML/CSS de référence

```html
<div class="brandline" aria-hidden="true"></div>
<div class="topbar">
  <a href="tel:+21670732651">+216 70 732 651</a>
  <a href="mailto:bestconseils@bestconseils.tn">bestconseils@bestconseils.tn</a>
  <div class="lang"><a aria-current="true" href="/">FR</a><a href="/en/">EN</a><a href="/ar/">AR</a></div>
</div>
<header class="nav">
  <a class="nav__logo" href="/"><img src="/assets/logo.svg" alt="BEST Conseils"></a>
  <nav aria-label="Principal">
    <ul class="nav__list">
      <li class="has-mega"><button aria-expanded="false">Entreprise</button>…</li>
      <li class="has-mega"><button aria-expanded="false">Expertises</button>…</li>
      <li><a href="/projets/">Projets</a></li>
      <li><a href="/actualites/">Actualités</a></li>
      <li><a href="/carrieres/">Carrières</a></li>
      <li><a href="/contact/">Contact</a></li>
    </ul>
  </nav>
  <a class="btn btn--red" href="/contact/demande-d-offre/">Demander une offre</a>
</header>
```

```css
.nav{position:sticky;top:0;z-index:50;display:flex;align-items:center;gap:32px;height:80px;padding-inline:max(24px,calc((100vw - var(--container))/2));background:#fff;box-shadow:0 1px 0 var(--line);transition:height .2s}
.nav.is-scrolled{height:64px;box-shadow:var(--shadow)}
.nav__list{display:flex;gap:28px;margin:0 auto;list-style:none}
.nav__list a,.nav__list button{position:relative;font:600 .9375rem var(--font-body);color:var(--blue-900);padding-block:8px}
.nav__list a::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:0;background:var(--red-600);transition:width .2s}
.nav__list a:hover::after,.nav__list a[aria-current]::after{width:100%}
.btn{display:inline-flex;align-items:center;height:44px;padding:0 22px;border-radius:var(--radius);font:600 .9375rem var(--font-body)}
.btn--red{background:var(--red-600);color:#fff}.btn--red:hover{background:var(--red-700)}
.topbar{background:var(--blue-900);color:#fff;font-size:.8125rem;height:40px;display:flex;align-items:center;gap:24px;padding-inline:max(24px,calc((100vw - var(--container))/2))}
```

---

## 5. Liste complète des pages d'un site professionnel

### 5.1 Pages essentielles (lancement — MVP)

| # | Page | Rôle | Priorité |
|---|---|---|---|
| 1 | Accueil | Convaincre en 10 secondes, orienter | ⭐⭐⭐ |
| 2 | Qui sommes-nous | Histoire (2006), mission, valeurs, chiffres | ⭐⭐⭐ |
| 3 | Notre équipe | Humaniser, prouver l'expertise | ⭐⭐⭐ |
| 4 | Démarche qualité | Rassurer bailleurs et administrations | ⭐⭐⭐ |
| 5 | Moyens et outils | Logiciels, modélisation, matériel | ⭐⭐ |
| 6 | Réseau de partenaires | Europe · Asie · Afrique | ⭐⭐ |
| 7 | Clients et bailleurs de fonds | Logos nommés + contexte | ⭐⭐⭐ |
| 8 | BEST Conseils Guinée | Présence internationale | ⭐⭐ |
| 9 | Expertises (page d'index) | Vue d'ensemble | ⭐⭐⭐ |
| 10 | 5 pages d'expertise prioritaires (routes/autoroutes, ouvrages d'art, VRD, structures, suivi de chantier) | Référencement + conversion | ⭐⭐⭐ |
| 11 | Projets (index filtrable) | Preuve n°1 | ⭐⭐⭐ |
| 12 | 12 fiches projets minimum | Preuve détaillée | ⭐⭐⭐ |
| 13 | Contact | Formulaire + carte + coordonnées | ⭐⭐⭐ |
| 14 | Demande d'offre | Formulaire qualifié B2B | ⭐⭐⭐ |
| 15 | Merci (confirmation) | Suivi des conversions | ⭐⭐ |
| 16 | Mentions légales | Obligation | ⭐⭐⭐ |
| 17 | Politique de confidentialité et cookies | Obligation | ⭐⭐⭐ |
| 18 | Page 404 personnalisée | UX | ⭐⭐ |
| 19 | Plan du site (HTML + XML) | Navigation / SEO | ⭐⭐ |

### 5.2 Pages de croissance (phase 2)

| # | Page | Rôle |
|---|---|---|
| 20 | Les 10 autres pages d'expertise | SEO longue traîne |
| 21 | Actualités / Insights (blog) | Autorité, SEO |
| 22 | Carrières + candidature spontanée | Recrutement |
| 23 | Téléchargements (plaquette, fiches, certificats) | Génération de leads |
| 24 | FAQ | Réduire les questions répétitives |
| 25 | Politique QHSE / Responsabilité sociétale | Exigence des bailleurs |
| 26 | Éthique et lutte contre la fraude (charte) | Exigence des bailleurs internationaux |
| 27 | Déclaration d'accessibilité | Bonne pratique |
| 28 | Page « Appels d'offres remportés / Marchés » | Preuve |
| 29 | Version arabe complète (RTL) | Audience locale |

### 5.3 Éléments transverses (présents sur toutes les pages)
Barre utilitaire · navbar · fil d'Ariane · bandeau cookies · bouton retour en haut · bandeau CTA avant footer · footer complet · boutons collants mobile (Appeler / WhatsApp / Offre) · recherche

---

## 6. Structure détaillée des pages principales (avec séparation des sections)

### 6.1 Page d'accueil — 11 sections

| # | Section | Fond | Séparation | Contenu |
|---|---|---|---|---|
| 0 | Navbar | blanc | filet bicolore | voir §4 |
| 1 | **Hero** | photo + voile bleu marine 60 % | – | H1 : *Des études d'experts au service de vos infrastructures* · sous-titre (routes, ouvrages d'art, aéroports, ports, rail, eau) · 2 boutons : [Voir nos projets] (rouge) [Parler à un ingénieur] (contour blanc) · indicateur « Depuis 2006 » |
| 2 | **Bande de confiance** | blanc | trait gris | Logos clients/bailleurs défilant lentement (version compacte) |
| 3 | **01 — Expertises** | gris perle | eyebrow + trait rouge | Grille 3×2 de cartes (icône, titre, 1 ligne, flèche) + lien « Toutes nos expertises » |
| 4 | **02 — Chiffres clés** | bleu marine + trame plan | **séparateur incliné** | 4 compteurs : années d'expérience · projets · pays · experts *(valeurs à fournir)* |
| 5 | **03 — Notre méthode** | blanc | eyebrow + trait rouge | Frise 5 étapes : Faisabilité → Conception → Dossier d'appel d'offres → Suivi des travaux → Réception |
| 6 | **04 — Projets à la une** | gris perle | eyebrow + trait rouge | 3–6 cartes projets + [Tous les projets] |
| 7 | **05 — Présence internationale** | blanc | eyebrow + trait rouge | Carte (Tunisie, Guinée, autres pays) + filiale Guinée |
| 8 | **06 — Pourquoi BEST Conseils** | bleu marine | séparateur incliné | 4 arguments : qualité · délais · experts · outils/réseau 3 continents |
| 9 | **07 — Clients et bailleurs** | blanc | eyebrow + trait rouge | Mur de logos nommés (2 rangées : clients / bailleurs) |
| 10 | **08 — Actualités** | gris perle | eyebrow + trait rouge | 3 derniers articles |
| 11 | **Bandeau CTA** | rouge → bleu (dégradé) ou bleu marine | séparateur incliné | « Ensemble, construisons votre projet » · [Demander une offre] · [Télécharger la plaquette] |
| 12 | **Footer** | bleu marine | filet bicolore en haut | voir §7 |

### 6.2 Bannière des pages internes (toutes)
Hauteur 280–360 px · photo + voile bleu · H1 blanc · fil d'Ariane · filet bicolore en bas.

### 6.3 Page « Expertises » (index)
1. Bannière
2. Intro (2 phrases) + [Demander une offre]
3. Grille des 4 familles → cartes d'expertise
4. Frise « cycle de vie du projet »
5. Bandeau CTA

### 6.4 Page d'expertise (modèle, ex. « Routes et autoroutes »)
1. Bannière + accroche
2. **01 — Ce que nous faisons** (neuf, modernisation, réhabilitation)
3. **02 — Nos livrables** (APS, APD, DCE, notes de calcul, plans, métrés)
4. **03 — Notre méthode** (frise)
5. **04 — Outils et logiciels**
6. **05 — Projets associés** (3 cartes)
7. **06 — Questions fréquentes** (accordéon)
8. Bandeau CTA avec interlocuteur nommé

### 6.5 Page « Projets » (index)
- Filtres : **Expertise · Pays · Client · Bailleur de fonds · Année · Type de mission**
- Grille de cartes (image 4:3, nom, client, pays, année, étiquettes)
- Pagination ou « Voir plus » ; tri par date
- Compteur « XX projets »

### 6.6 Fiche projet (modèle)
1. Bannière (image du projet)
2. **Fiche d'identité** (tableau) : Client · Bailleur · Pays/région · Année · Mission · Montant/longueur (si publiable)
3. Contexte → Enjeux → Notre intervention → Résultat
4. Galerie (photos, plans, modèle 3D)
5. Chiffres du projet
6. Projets similaires
7. CTA

### 6.7 Page « Qui sommes-nous »
Mot de la direction · histoire (frise 2006 → 2011 filiale Guinée → aujourd'hui) · mission/valeurs · clients Tunisie vs international · chiffres · réseau 3 continents · CTA

### 6.8 Page « Notre équipe »
Direction (photos, rôle, courte bio, LinkedIn) · domaines d'expertise de l'équipe · recrutement (lien Carrières)

### 6.9 Page « Démarche qualité »
Contrôle qualité des études · respect des délais · personnel qualifié · processus de revue · certifications **(uniquement si justifiées)** · politique QHSE · éthique/anti-fraude

### 6.10 Page « Contact »
- 2 colonnes : formulaire (gauche) / coordonnées + carte (droite)
- Formulaire : type de demande (Offre de service · Renseignement · Appel d'offres · Candidature · Autre) · nom · organisation · fonction · email pro · téléphone · pays · message · pièce jointe · consentement
- Coordonnées : adresse, téléphone, email, WhatsApp Business, LinkedIn, horaires **cohérents** (lun–ven 8h30–17h30)
- Bloc « Filiale Guinée »

---

## 7. Footer professionnel

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ████ filet bicolore ████                                                     │
│ [LOGO blanc]            ENTREPRISE        EXPERTISES          CONTACT        │
│ Bureau d'études et      Qui sommes-nous   Routes/autoroutes   Résidence      │
│ de suivi des travaux.   Équipe            Ouvrages d'art      Tunis-Carthage │
│ Depuis 2006.            Qualité           Aéroports · Ports   A10 Borj       │
│                         Partenaires       Rail · Eau          Baccouche      │
│ in  ▶  (réseaux)        Guinée            VRD · Structures    2027 Ariana    │
│                         Carrières         Suivi de chantier   ☎ +216 70 732 651 │
│                                                               ✉ email · WhatsApp│
│ ───────────────────────────────────────────────────────────────────────────  │
│ © 2026 BEST Conseils · Mentions légales · Confidentialité · Cookies · Plan   │
│ du site · Accessibilité                              FR | EN | AR            │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 8. Système de composants (design system)

| Composant | Spécification |
|---|---|
| **Bouton primaire** | Rouge `#C8102E`, texte blanc, 44 px, radius 6 px |
| **Bouton secondaire** | Contour bleu 2 px, texte bleu ; sur fond sombre : contour blanc |
| **Lien texte** | Bleu, soulignement au survol, flèche → |
| **Carte expertise** | Fond blanc, bordure `--line`, icône bleue, survol : élévation + trait rouge 3 px en haut |
| **Carte projet** | Image 4:3, étiquettes en pastilles bleu clair, métadonnées en gris, survol : zoom 1,03 |
| **Compteur** | Chiffres JetBrains Mono 3–4 rem, blanc sur bleu ; suffixe en rouge clair |
| **Frise méthode** | 5 pastilles numérotées reliées par un trait (bleu), étape active en rouge |
| **Étiquettes** | Pastilles `--blue-100` / texte bleu |
| **Accordéon FAQ** | Filets gris, icône +/− rouge |
| **Formulaires** | Labels visibles, champs 48 px, focus bleu, erreurs rouge foncé + texte explicite |
| **Icônes** | Jeu cohérent (Lucide ou Phosphor), trait 1,5 px |
| **Photos** | Réelles (projets, chantier, drone), traitement uniforme, WebP/AVIF |
| **Animations** | Fondu + glissement 16 px (250 ms), compteurs au scroll, `prefers-reduced-motion` respecté |

---

## 9. Technique

### 9.1 Plateforme
**Recommandation : WordPress moderne** (un seul site + Polylang pour FR/EN/AR) avec thème bloc sur-mesure, ou **Astro/Next.js + CMS** si budget et développeur disponibles (détail dans `planmodern.md` §7).

Types de contenus : Projets · Expertises · Équipe · Actualités · Clients/Bailleurs · Offres d'emploi
Taxonomies : Expertise · Pays · Bailleur · Année · Type de mission

### 9.2 Performance
LCP < 2,5 s · INP < 200 ms · CLS < 0,1 · page d'accueil < 1,5 Mo · Lighthouse ≥ 90 (perf.) / ≥ 95 (accessibilité, SEO) · images WebP/AVIF · polices auto-hébergées · CDN + cache

### 9.3 Sécurité
HTTPS/HSTS · 2FA administrateurs · sauvegardes quotidiennes externalisées · pare-feu applicatif · mises à jour planifiées · anti-spam formulaires (Turnstile/hCaptcha) · limitation des tentatives de connexion

### 9.4 Email et communication
Adresses professionnelles sur le domaine (`contact@`, `offres@`, `carrieres@`) en remplacement de l'adresse `@gnet.tn` · SPF/DKIM/DMARC · accusé de réception automatique · WhatsApp Business · notification interne des demandes d'offre

### 9.5 SEO
- 1 page = 1 intention ; `title` ≤ 60 car., description ≤ 155 car.
- Balises `hreflang` FR/EN/AR, canonical, plan XML, `robots.txt`
- Schema.org : `Organization`, `ProfessionalService`, `BreadcrumbList`, `Article`, `ContactPage`
- Redirections 301 de toutes les anciennes URL
- Google Business Profile + LinkedIn entreprise complets
- Textes alternatifs descriptifs partout (y compris logos)
- Mots-clés : bureau d'études routes Tunisie · étude autoroute · ouvrages d'art · étude VRD lotissement · suivi de chantier · étude aéroportuaire · étude hydraulique ; EN : *road design consultancy Tunisia*, *infrastructure engineering consultancy Africa*

### 9.6 Mesure
Matomo ou Plausible (respect de la vie privée) · Google Search Console · événements : clic téléphone, clic WhatsApp, envoi formulaire, téléchargement plaquette, filtre projets

### 9.7 Légal
Mentions légales (raison sociale, matricule fiscal, RC, directeur de publication, hébergeur) · politique de confidentialité · bannière cookies · accords écrits des clients/bailleurs pour les logos et les références · droits des photos

---

## 10. Contenu à produire

| Contenu | Quantité minimale | Responsable |
|---|---|---|
| Fiches projets (texte + 3–6 images) | 12 | BEST Conseils |
| Photos chantier/drone, portraits équipe | 40+ | BEST Conseils / photographe |
| Textes des 15 pages d'expertise (300–500 mots chacune) | 15 | Rédacteur + ingénieurs |
| Chiffres clés vérifiés | 4–6 | Direction |
| Biographies direction/experts | 6–10 | Direction |
| Logos vectoriels HD (BEST + clients + bailleurs) | tous | BEST Conseils |
| Plaquette PDF FR/EN | 1 | Graphiste |
| Articles de lancement | 3 | Rédacteur |
| Traduction EN (et AR si retenue) | toutes pages | Traducteur technique |

---

## 11. Feuille de route

| Phase | Durée | Livrables |
|---|---|---|
| 0. Cadrage | 1 sem. | Objectifs, accès, sauvegarde du site actuel, choix techno |
| 1. Identité | 1 sem. | Logo vectoriel, couleurs exactes, polices, kit UI |
| 2. UX/Maquettes | 2 sem. | Arborescence validée, wireframes, maquettes desktop + mobile |
| 3. Contenu | 3 sem. (parallèle) | Projets, photos, textes, traductions |
| 4. Développement | 4 sem. | Thème, navbar/méga-menu, modèles de pages, formulaires, carte, multilingue |
| 5. SEO + recette | 2 sem. | Métas, schémas, redirections 301, tests accessibilité/perf/sécurité |
| 6. Mise en ligne | 3 jours | Bascule DNS, Search Console, suivi des 404 |
| 7. Amélioration continue | mensuel | Articles, nouveaux projets, analyse des indicateurs |

**Total : 10 à 12 semaines** (le contenu des projets est le facteur de délai principal).

---

## 12. Indicateurs de réussite (6 mois)

| Indicateur | Objectif |
|---|---|
| Demandes d'offre / contacts qualifiés | ×2 |
| Pages vues « Projets » | ≥ 40 % des visiteurs |
| Temps moyen | > 2 min |
| Rebond mobile | < 55 % |
| Pages indexées | ≥ 50 |
| Core Web Vitals | 100 % « bons » |

---

## 13. Check-list finale avant mise en ligne

**Design**
- [ ] Couleurs exactes du logo appliquées (bleu + rouge)
- [ ] Séparations de sections cohérentes (fonds alternés, eyebrows, traits rouges, filet bicolore)
- [ ] Navbar : sticky, méga-menu, CTA, mobile, clavier
- [ ] Responsive testé (320 → 1920 px)

**Contenu**
- [ ] 12 projets publiés minimum
- [ ] Plus aucune faute (« Dimance », « Conception », « diagnostics »…)
- [ ] Ancienneté mise à jour (« près de 20 ans »), © 2026
- [ ] Horaires cohérents (plus de « 24h/24 »)
- [ ] Aucune certification annoncée sans justificatif

**Technique**
- [ ] 301 depuis toutes les anciennes URL
- [ ] HTTPS, sauvegardes, 2FA
- [ ] Core Web Vitals verts, accessibilité AA
- [ ] Formulaires testés (réception, anti-spam, accusé)
- [ ] Mentions légales, confidentialité, cookies
- [ ] Sitemap XML soumis, Search Console, analytics
- [ ] Google Business Profile et LinkedIn à jour

---

## 14. Prochaine étape proposée

Construire la **maquette HTML/CSS de la page d'accueil** avec : le logo en bleu/rouge, la navbar à méga-menu, les 11 sections séparées (fonds alternés, séparateurs inclinés, filet bicolore) et le footer — prête à être transformée en thème WordPress.
