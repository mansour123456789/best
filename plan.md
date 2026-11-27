# PLAN.md — Inventaire complet du site actuel

> **Site analysé :** https://www.bestconseils.tn/
> **Date du scan :** 26 novembre 2026
> **Entreprise :** BEST Conseils — Bureau d'Études et de Suivi des Travaux
> **Technologie détectée :** WordPress (multisite, plugin *Multisite Language Switcher*) + Slider Revolution 6.5.8
> **Langues :** Français (principale) + Anglais (`/en/`)
> **Copyright affiché :** © 2022

---

## 1. Arborescence du site (sitemap actuel)

```
Accueil (/)
├── Présentation (/presentation/)
├── Projets (/projets/)                          ⚠️ PAGE VIDE
├── Services (/services/)
│   ├── Étude et conception des plans (/services/etude-et-coneption-des-plans/)
│   ├── Nous intervenons pour (/services/nous-intervenons-pour/)
│   └── Planification et suivi de chantier (/services/planification-et-suivi-de-chantier/)
├── Contactez-nous (/contactez-nous/)
└── Sélecteur de langue : EN (/en/) | FR (/)
```

**Version anglaise (`/en/`)**

| FR | EN |
|---|---|
| Accueil | Home (`/en/`) |
| Présentation | who are we (`/en/who-are-we/`) |
| Projets | Projects (`/en/projects/`) — vide aussi |
| Services | Services (`/en/services/`) |
| Étude et conception des plans | PLAN STUDY AND DESIGN (`/en/services/plan-study-and-design/`) |
| Planification et suivi de chantier | SITE PLANNING AND MONITORING (`/en/services/site-planning-and-monitoring/`) |
| Nous intervenons pour | WE WORK FOR (`/en/services/we-work-for/`) |
| Contactez-nous | Contact us (`/en/contact-us/`) |

---

## 2. Éléments communs à toutes les pages

### 2.1 Header
- Logo : `https://www.bestconseils.tn/wp-content/uploads/2021/12/logo-1.png` (lien vers l'accueil)
- Menu : Accueil · Présentation · Projets · Services (sous-menu à 3 entrées) · Contactez nous
- Drapeaux de langue : GB / FR

### 2.2 Footer (identique partout)

**Présentation**
> Le Bureau d'Études et de Suivi des Travaux (BEST Conseils) est un bureau d'études qui se veut une institution au service de l'ingénierie et du développement. Il a été créé en 2006 pour répondre à la demande croissante en matière de développement des infrastructures tant en Tunisie qu'à l'étranger.

**Entreprise** : Présentation · Services · Projets · Contactez nous

**Adresse**
```
Résidence Tunis-Carthage A10 Borj Baccouche
2027 Ariana, Tunisie
Tél  : 00 216 70 732 651
Fax  : 00 216 70 732 652
Email: bestconseils@bestconseils.tn
```

**Heures de travail**
> Notre support disponible pour vous aider 24 heures sur 24, 7 jours sur 7.
- Lundi - Vendredi : 08:30 to 17:30
- Samedi - Dimance : Fermé

**Copyright** : © 2022 Best conseil - Bureau d'étude et suivi des travaux

---

## 3. PAGE : Accueil (`/`)

**Titre SEO :** Best conseil – Bureau d'étude et suivi des travaux

### 3.1 Slider principal (Slider Revolution — 3 diapositives)

**Slide 1** (image : « chemin de fer »)
> DES ÉTUDES D'EXPERTS AU SERVICE DE VOS PROJETS
> Nous assurons l'étude et la conception de vos projets dans le respect des exigences techniques et des contraintes du terrain.
> **[Voir nos réalisations]** → /projets/

**Slide 2** (image : « banner020 »)
> La conformité, la sécurité et le bon déroulement des travaux de vos projets font partie d'un grand défi que nous devons relever.
> VOS PROJETS SONT NOS DÉFIS.
> **[Voir nos réalisations]** → /projets/

**Slide 3** (image : « banner03 »)
> Nous nous engageons à une démarche qualité rigoureuse dès le lancement des travaux jusqu'à la livraison du projet.
> UNE DÉMARCHE QUALITÉ POUR UN PROJET SÉCURISÉ
> **[Voir nos réalisations]** → /projets/

### 3.2 Bandeau d'appel à l'action
> ### ENSEMBLE, Construisons votre projet !
> **[CONTACTEZ NOUS]** → /contactez-nous/

### 3.3 Bloc « Services » (3 cartes)

**Carte 1 — ÉTUDE ET CONEPTION DES PLANS**
Image : `20200217_111724_2-600x300.jpg`
> Best Conseils assure l'étude et la conception de votre projet dans les règles de l'art qu'il relève de l'infrastructure de transport, de l'aménagement urbain ou de la construction. Polyvalents, nous effectuons des études diverses : routières, de structures, économiques, hydrologiques et hydrauliques.
**[Lire plus]** → /services/etude-et-coneption-des-plans/

**Carte 2 — PLANIFICATION ET SUIVI DE CHANTIER**
Image : `img-services02-600x300.jpg`
> L'équipe de Best Conseils assure une planification adaptée et un suivi de qualité dès le lancement des travaux jusqu'à la livraison du projet. Expérimentés, nous intervenons pour la coordination des travaux et l'organisation des tâches pour l'achèvement des travaux dans les délais convenus.
**[Lire plus]** → /services/planification-et-suivi-de-chantier/

**Carte 3 — NOUS INTERVENONS POUR :**
Image : `img-services03-600x300.jpg`
- Les études d'aménagement des infrastructures aéroportuaires et des pistes d'envol
- Les études d'aménagement des infrastructures portuaires
- Les études d'aménagement des infrastructures ferroviaires
- Les études de faisabilité économique et environnementale des projets d'infrastructures
- Les études de structures des bâtiments industriels

**[Lire plus]** → /services/nous-intervenons-pour/

### 3.4 Bloc « Nos projets »
> ## Nos projets
⚠️ **Section vide** : aucun projet affiché (titre seul).

### 3.5 Bloc « ILS NOUS ONT FAIT CONFIANCE » (9 logos clients, sans texte alternatif)
`rfr.jpg` · `tunisie_autouroutes.png` · `logo.gif` · `telechargement.png` · `nominationjort-1_0.jpg` · `aft.png` · `logo-mehat-final7.png` · `SPLT.png` · `logo_ommp.png`

### 3.6 Bloc « LES BAILLEURS DE FOND » (8 logos, sans texte alternatif)
`afc.png` · `kfw.png` · `africa.png` · `boad.png` · `badea.png` · `pif.png` · `arab.png` · `bei.png`

> Les logos sont des images sans nom visible dans le code ; leur identification doit être confirmée avec le client (probables : Autoroutes de Tunisie, SPLT, OMMP, ministère de l'Équipement, KfW, BEI, BOAD, BADEA, etc.).

---

## 4. PAGE : Présentation (`/presentation/`)

**Titre SEO :** Présentation – Best conseil
**Fil d'Ariane :** Best conseil > Présentation
**Image :** `img-presentation02-150x150.jpg`

### ENSEMBLE, Construisons votre projet !

> Le Bureau d'Études et de Suivi des Travaux (BEST Conseils) est un bureau d'études qui se veut une institution au service de l'ingénierie et du développement. Il a été créé en 2006 pour répondre à la demande croissante en matière de développement des infrastructures tant en Tunisie qu'à l'étranger.

**Nos clients en Tunisie :**
– Les administrations
– Les organismes publics
– Les collectivités locales
– Les sociétés privées

**Nos clients à l'International :**
– Les gouvernements nationaux
– Les institutions internationales d'aide au développement

> Best Conseils s'engage à une démarche qualité sur l'ensemble de ses prestations. Effectivement, nous veillons à appliquer un contrôle de qualité sur les études, respecter les délais impartis et à intégrer un personnel qualifié. Ainsi, nous parvenons à livrer un projet sécurisé et parfaitement conforme au cahier des charges.

> Best Conseils met à votre service un panel d'experts dans tous les domaines relatifs aux infrastructures de transport. Nous collaborons également avec un réseau de partenaires pluridisciplinaires qui s'étend sur 3 continents : Europe, Asie et Afrique.

**Image :** `img-presentation-600x300.jpg`

> Nous intervenons principalement dans les domaines de transport, de l'eau, de l'aménagement urbain et rural, des voiries et réseaux divers et de l'environnement.

> Dans une démarche de développement et d'ouverture sur les marchés étrangers, une filiale a été inaugurée en Guinée Conakry en Octobre 2011 : BEST Conseils Guinée.

**Nos domaines d'activités :**
– Infrastructures de transport (terrestre, aérien et maritime)
– Aménagements urbains et construction
– Eau, Environnement
– Études économiques

### Pourquoi nous choisir ?

> Avec plus de 10 ans d'expérience dans le domaine d'études et de suivi des travaux, Best Conseils se positionne parmi les meilleurs prestataires sur le marché et se présente comme le partenaire idéal pour mener à bien vos projets d'infrastructure de transport, d'aménagement et de construction.

> Best Conseils met à la disposition de son équipe un matériel performant, des moyens logistiques efficaces et des logiciels informatiques à la pointe de la technologie dans le but d'effectuer les conceptions, modélisations, calculs et analyses avec la précision et la rigueur requises. Cela nous permet d'assurer des services de qualité dans des délais optimums.

---

## 5. PAGE : Projets (`/projets/`)

**Titre SEO :** Projets – Best conseil
**Fil d'Ariane :** Best conseil > Projets

⚠️ **La page ne contient aucun contenu** (ni liste, ni fiche projet, ni image). Seul le footer est présent. Même constat sur `/en/projects/`.

> Version EN : un texte « How are we » reprend la présentation de l'entreprise :
> *« The Bureau of Studies and Follow-up of Works (BEST Conseils), is a Design Office which wants to be an institution at the service of engineering and development. It was created in 2006 to meet the growing demand for infrastructure development both in Tunisia and abroad. It is mainly involved in the fields of transport, water, urban and rural development, roads and other networks and the environment. »*

---

## 6. PAGE : Services (`/services/`)

**Titre SEO :** Services – Best conseil

**Carte 1 — ÉTUDE ET CONCEPTION DES PLANS**
> Best Conseils assure l'étude et la conception de votre projet dans les règles de l'art qu'il relève de l'infrastructure de transport, de l'aménagement urbain ou de la construction.
→ /services/etude-et-coneption-des-plans/

**Carte 2 — PLANIFICATION ET SUIVI DE CHANTIER**
> L'équipe de Best Conseils assure une planification adaptée et un suivi de qualité dès le lancement des travaux jusqu'à la livraison du projet.
→ /services/planification-et-suivi-de-chantier/

**Carte 3 — NOUS INTERVENONS POUR**
– Les études routières (nouveau projet, modernisation, réhabilitation, etc.)
– Les études des voies rapides urbaines (nouveau projet, modernisation, réhabilitation, etc.)
– Les études des liaisons autoroutières (nouveau projet, modernisation, réhabilitation, etc.)
→ /services/nous-intervenons-pour/

---

## 7. PAGE : Étude et conception des plans (`/services/etude-et-coneption-des-plans/`)

**Image :** `20200217_111724_2-scaled-1000x600.jpg`

> Best Conseils assure l'étude et la conception de votre projet dans les règles de l'art qu'il relève de l'infrastructure de transport, de l'aménagement urbain ou de la construction. Polyvalents, nous effectuons des études diverses : routières, de structures, économiques, hydrologiques et hydrauliques.

> Travaillant en étroite collaboration avec des partenaires qualifiés tunisiens, européens, asiatiques et africains, nous veillons à finaliser la phase de conception dans le respect des exigences techniques du projet ainsi que les contraintes du terrain.

> Disposant de systèmes informatiques dédiés, nous sommes en mesure d'assurer les conceptions, modélisations ainsi que les calculs structurels nécessaires à l'exécution de vos travaux de construction.

---

## 8. PAGE : Nous intervenons pour (`/services/nous-intervenons-pour/`)

**Image :** `img-services03.jpg`

**Bloc 1 — Routes et voiries**
– Les études routières (nouveau projet, modernisation, réhabilitation, etc.)
– Les études des voies rapides urbaines (nouveau projet, modernisation, réhabilitation, etc.)
– Les études des liaisons autoroutières (nouveau projet, modernisation, réhabilitation, etc.)
– Les études des routes rurales
– Les études des ouvrages d'arts routiers et hydrauliques
– Les études d'aménagement des voiries et des réseaux divers des lotissements (nouveau projet, réhabilitation, etc.)

**Bloc 2 — Bâtiment, assistance et pilotage**
– Les études de structures des bâtiments à usage d'habitation
– L'assistance technique, le suivi et le contrôle des travaux d'infrastructures de transports (routes, aéroports, ports, chemins de fer, etc.)
– Le pilotage des projets (études et constructions)
– Les diagnostiques, les expertises, les évaluations – La formation.

**Bloc 3 — Aéroports, ports, rail, économie**
– Les études d'aménagement des infrastructures aéroportuaires et des pistes d'envol
– Les études d'aménagement des infrastructures portuaires
– Les études d'aménagement des infrastructures ferroviaires
– Les études de faisabilité économique et environnementale des projets d'infrastructures
– Les études de structures des bâtiments industriels

---

## 9. PAGE : Planification et suivi de chantier (`/services/planification-et-suivi-de-chantier/`)

**Image :** `img-services02.jpg`

> L'équipe de Best Conseils assure une planification adaptée et un suivi de qualité dès le lancement des travaux jusqu'à la livraison du projet. Expérimentés, nous intervenons pour la coordination des travaux et l'organisation des tâches pour l'achèvement des travaux dans les délais convenus.

> Tout au long de l'exécution des travaux de votre projet, nous restons attachés à une démarche qualité rigoureuse tout en garantissant d'accomplir toutes les missions confiées avec la rigueur requise.

> *(Ce paragraphe est répété une seconde fois, à l'identique, sur la page.)*

---

## 10. PAGE : Contactez-nous (`/contactez-nous/`)

**Titre de page :** PRENEZ CONTACT AVEC NOUS
**Sous-titre :** Contactez nous

**Formulaire** (champs non détaillés dans le scan ; type de demande sous forme de choix) :
- Offre de service
- Renseignement
- Autre

**Adresse :** Résidence Tunis-Carthage A10 Borj Baccouche — 2027 Ariana, Tunisie

**CONTACT INFO**
- Téléphone : 00 216 70 732 651
- Fax : 00 216 70 732 652
- Emails : bestconseils@bestconseils.tn · bestconseils@gnet.tn

**Carte :** Google Maps intégrée (BEST Conseils — coordonnées ≈ 36.8514 N, 10.1958 E)

---

## 11. Synthèse des domaines d'activité (toutes pages confondues)

1. **Infrastructures de transport** : routes, voies rapides urbaines, autoroutes, routes rurales, ouvrages d'art, aéroports/pistes, ports, chemins de fer
2. **Aménagement urbain et construction** : VRD / lotissements, structures bâtiments d'habitation et industriels
3. **Eau et environnement** : études hydrologiques et hydrauliques, faisabilité environnementale
4. **Études économiques** : faisabilité économique des infrastructures
5. **Services transverses** : conception et modélisation, calculs structurels, planification et suivi de chantier, assistance technique et contrôle, pilotage de projets, diagnostics / expertises / évaluations, formation

## 12. Faits clés de l'entreprise

| Élément | Valeur |
|---|---|
| Création | 2006 |
| Siège | Ariana, Tunis-Carthage (Tunisie) |
| Filiale | BEST Conseils Guinée (Conakry), inaugurée en octobre 2011 |
| Réseau de partenaires | 3 continents : Europe, Asie, Afrique |
| Clients Tunisie | Administrations, organismes publics, collectivités locales, sociétés privées |
| Clients international | Gouvernements nationaux, institutions internationales d'aide au développement |
| Horaires | Lun–Ven 08:30–17:30 |

---

## 13. Anomalies et problèmes constatés lors du scan

### Contenu
- ❌ Page **Projets vide** (FR et EN) et section « Nos projets » vide sur l'accueil → c'est la preuve de crédibilité n°1 d'un bureau d'études
- ❌ **Faute dans le titre et l'URL** : « CONEPTION » au lieu de « CONCEPTION » (corrigée sur la page Services, pas dans le titre ni l'URL)
- ❌ « Samedi - **Dimance** » (Dimanche) · « 08:30 **to** 17:30 » (mot anglais dans la version française)
- ❌ Contradiction : « support disponible **24h/24, 7j/7** » vs horaires Lun–Ven 08:30–17:30
- ❌ « **Plus de 10 ans** d'expérience » alors que l'entreprise date de 2006 (≈ 20 ans en 2026)
- ❌ Paragraphe **dupliqué** sur la page Planification et suivi de chantier
- ❌ « diagnostiques » → « diagnostics » ; liste de services mal structurée (tirets collés, « – La formation » accolé)
- ❌ La page « Nous intervenons pour » n'a **aucun intertitre** (3 blocs de listes sans titre)
- ❌ Copyright **2022** (obsolète)
- ❌ Aucun chiffre clé, aucun témoignage, aucune certification, aucune équipe, aucune actualité
- ❌ Version anglaise partiellement en français (footer, adresse, horaires) et titres EN incohérents (« who are we », « How are we »)
- ❌ Libellés des services incohérents entre accueil et page Services (la carte « Nous intervenons pour » n'affiche pas les mêmes puces)

### Technique / UX
- ❌ Lien email du footer **cassé** (le lien est concaténé à l'URL courante : `/presentation/bestconseils@bestconseils.tn`)
- ❌ Images du slider = `dummy.png` dans le HTML (chargement différé non optimisé)
- ❌ Logo chargé en **http://** (contenu mixte)
- ❌ Logos clients / bailleurs **sans attribut alt** (accessibilité + SEO)
- ❌ Slider Revolution 6.5.8 (plugin lourd, version ancienne)
- ❌ Aucun lien vers LinkedIn / réseaux sociaux, aucun numéro WhatsApp, aucune mention légale / politique de confidentialité
- ❌ Pas de CTA « Demander un devis / Répondre à un appel d'offres », pas de téléchargement de plaquette
- ❌ Sélecteur de langue par drapeaux (un drapeau ≠ une langue ; pas d'arabe)
- ❌ Adresse email secondaire `@gnet.tn` (fournisseur d'accès) affichée : peu professionnel
- ❌ Fax mis en avant sur la page contact, alors que les canaux modernes sont absents

---

## 14. Fichiers médias à récupérer avant refonte

```
/wp-content/uploads/2021/12/logo-1.png
/wp-content/uploads/2021/12/20200217_111724_2(-scaled).jpg
/wp-content/uploads/2021/12/img-services02.jpg
/wp-content/uploads/2021/12/img-services03.jpg
/wp-content/uploads/2021/12/img-presentation.jpg
/wp-content/uploads/2021/12/img-presentation02.jpg
/wp-content/uploads/2021/12/rfr.jpg
/wp-content/uploads/2021/12/tunisie_autouroutes.png
/wp-content/uploads/2021/12/logo.gif
/wp-content/uploads/2021/12/telechargement.png
/wp-content/uploads/2021/12/nominationjort-1_0.jpg
/wp-content/uploads/2021/12/aft.png
/wp-content/uploads/2021/12/logo-mehat-final7.png
/wp-content/uploads/2021/12/SPLT.png
/wp-content/uploads/2021/12/logo_ommp.png
/wp-content/uploads/2021/12/afc.png  kfw.png  africa.png  boad.png
/wp-content/uploads/2021/12/badea.png  pif.png  arab.png  bei.png
(bannières du slider : « chemin de fer », « banner020 », « banner03 » — via Slider Revolution)
```

> **Remarque :** ce document reprend le contenu textuel visible du site. Les champs détaillés du formulaire de contact et le contenu chargé dynamiquement (JavaScript) ne sont pas lisibles par un scan statique ; à vérifier dans l'administration WordPress.
