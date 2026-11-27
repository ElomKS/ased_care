# ASED Care — cartographie du site actuel (`asedcare.org`)

> Recon **passive et publique** réalisée le **27 novembre 2026**.
> Aucune tentative d'accès administratif, aucun scan de vulnérabilité, aucune modification du site distant.
> Sources : DNS publics, en-têtes HTTP, `robots.txt`, sitemaps WordPress, API REST publique, HTML des 18 pages, certificat transparency (crt.sh).

---

## 1. Synthèse

| Élément | Résultat |
|---|---|
| Domaine | `asedcare.org` (apex + `www` + `mail`) |
| Hébergement | HostGator / Unified Layer (NS HostGator, PTR `unifiedlayer.com`) |
| Adresse IP | `69.6.196.87` (IPv4 uniquement, aucun AAAA observé) |
| Serveur web | Apache, HTTPS forcé par redirections 301 |
| TLS | Let's Encrypt (émetteur `YR1`), valide du 12/10/2026 au 10/01/2027 |
| CMS | WordPress 7.1.5, site « ASED Care — Aide et Soutien à l'Enfant Démuni » |
| Thème | OceanWP 4.2.6 |
| Builder | Elementor 4.3.4 (Elementor AI, Elementor One, MCP Composer exposés dans l'API) |
| Pages publiées | 18 pages WordPress, **0 article**, 79 médias, 1 utilisateur (« Paul »), 2 catégories |
| Hiérarchie WordPress | **Toutes les pages ont `parent = 0`** : il n'existe aucune page « imbriquée » au sens WordPress. L'arborescence visible vient des menus uniquement. |
| Langues | FR par défaut + EN via GTranslate (widget JS, **sans URL dédiée** `/en/` ou `/fr/`) |
| Formulaires | GiveWP 4.16.4 (dons) + Contact Form 7 6.1.7 (contact) + WPForms présent |
| Redirections | HTTP→HTTPS, `www`→apex, slash final, `sitemap.xml`, `?p=94`, `/wp-admin/` |
| Anomalies majeures | Liens et images vers `www.enfantdemuni.org` (DNS mort), vidéo chaînée en HTTP depuis `enfantdemuni.com` (certificat invalide en HTTPS), variantes de casse en 200, absence de `hreflang` |

---

## 2. Diagramme d'infrastructure

```mermaid
flowchart LR
    V["Visiteur"] --> DNS["DNS public<br/>NS : hgns1 / hgns2.hostgator.com"]
    DNS --> IP["69.6.196.87<br/>PTR : 69-6-196-87.unifiedlayer.com"]
    IP --> TLS["TLS — Let's Encrypt YR1<br/>asedcare.org · www · mail"]
    TLS --> APACHE["Apache HTTP"]
    APACHE --> WP["WordPress 7.1.5<br/>ASED Care"]

    WP --> DB[("Base de données<br/>MySQL / MariaDB — déduit")]
    WP --> THEME["OceanWP 4.2.6"]
    WP --> ELEM["Elementor 4.3.4<br/>+ AI / One / MCP"]
    WP --> GIVE["GiveWP 4.16.4<br/>formulaires de don"]
    WP --> GT["GTranslate 5.0.1<br/>widget FR ↔ EN"]
    WP --> CF7["Contact Form 7 6.1.7<br/>formulaire ID 490"]
    WP --> GALLERY["Photo Gallery 1.8.47<br/>+ Booster"]
    WP --> MI["MonsterInsights"]
    WP --> REST["API REST publique<br/>/wp-json/"]
    WP --> MAP["Sitemaps XML<br/>wp-sitemap.xml"]
    WP --> FEED["Flux RSS<br/>/feed/, /comments/feed/"]

    REST -. "dns-prefetch" .-> CDN["cdn.gtranslate.net"]
    WP -. "vidéo hotlinkée en HTTP" .-> EXT1["www.enfantdemuni.com<br/>200 en HTTP, TLS invalide"]
    WP -. "3 liens + 2 images morts" .-> EXT2["www.enfantdemuni.org<br/>NXDOMAIN"]
    WP -. "réseaux sociaux" .-> FB["facebook.com/ASED.BAMAKO.MALI<br/>facebook.com/ASEDMALI"]

    MX["MX : mail.asedcare.org (prio 0)<br/>SPF : include:websitewelcome.com"] --> MAIL["Yahoo Mail<br/>asedkidal@yahoo.fr"]
```

### 2.1 Enregistrements DNS observés

| Type | Valeur |
|---|---|
| A | `asedcare.org → 69.6.196.87` |
| CNAME | `www.asedcare.org → asedcare.org` |
| A | `mail.asedcare.org → 69.6.196.87` |
| AAAA | aucun |
| MX | `mail.asedcare.org`, priorité 0 |
| TXT | `v=spf1 a mx include:websitewelcome.com ~all` |
| NS | `hgns1.hostgator.com`, `hgns2.hostgator.com` |
| SOA | `hgns1.hostgator.com`, `root.sh00047.hostgator.com` |
| PTR | `69-6-196-87.unifiedlayer.com` |

Certificat transparency (crt.sh) : un seul certificat actif couvrant `asedcare.org`, `www.asedcare.org`, `mail.asedcare.org` — aucun autre sous-domaine public découvert.

### 2.2 En-têtes HTTP de la page d'accueil

```
HTTP/1.1 200 OK
Server: Apache
X-UA-Compatible: IE=edge
Link: <https://cdn.gtranslate.net/>; rel=dns-prefetch,
      <https://asedcare.org/wp-json/>; rel="https://api.w.org/",
      <https://asedcare.org/wp-json/wp/v2/pages/94>; rel="alternate"; title="JSON"; type="application/json",
      <https://asedcare.org/>; rel=shortlink
Permissions-Policy: private-state-token-redemption/issuance = self + Google/recaptcha/hcaptcha
Content-Type: text/html; charset=UTF-8
```

Absents de la réponse : `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`. Aucun en-tête de cache/CDN : Apache sert directement l'origine.

### 2.3 Empreinte logicielle (versions relevées dans le HTML / API)

| Composant | Version | Indice |
|---|---|---|
| WordPress | 7.1.5 | `<meta name="generator">` |
| GiveWP | 4.16.4 | `<meta name="generator">`, `give/build/...?ver=4.16.4` |
| Elementor | 4.3.4 | `<meta name="generator">`, JS frontend |
| OceanWP | 4.2.6 | `wp-content/themes/oceanwp/...?ver=4.2.6` |
| GTranslate | 5.0.1 | `gtranslate/js/base.js?ver=5.0.1` |
| Contact Form 7 | 6.1.7 | `contact-form-7/includes/js/index.js?ver=6.1.7` |
| Photo Gallery (WD) | 1.8.47 | `photo-gallery/js/scripts.min.js?ver=1.8.47` |
| Swiper (Elementor) | 8.4.5 | `elementor/assets/lib/swiper/v8/swiper.min.js` |
| WPForms, MonsterInsights, Elementor AI, Elementor MCP Composer | versions non exposées | namespaces REST `wpforms/v1`, `monsterinsights/v1`, `elementor-ai/v1`, `elementor-mcp-composer/v1.0.19` |

Namespaces REST publics : `give-api/v2`, `oembed/1.0`, `contact-form-7/v1`, `oceanwp/v1`, `elementor-mcp-composer/v1.0.19`, `elementor-one/v1`, `givewp/v3`, `givewp/form-builder/email-preview`, `monsterinsights/v1`, `elementor/v1/documents`, `elementor/v1`, `elementor-ai/v1`, `elementor/v1/feedback`, `wpforms/v1`, `mcp`, `wp/v2`, `wp-site-health/v1`, `wp-block-editor/v1`, `wp-abilities/v1`.

Volumes exposés par l'API REST publique (`X-WP-Total`) : 18 pages, 0 article, 79 médias, 1 utilisateur, 2 catégories, 0 étiquette.

---

## 3. Redirections et réponses spéciales

```mermaid
flowchart TD
    H1["http://asedcare.org/"] -->|"301"| HTTPS["https://asedcare.org/"]
    W1["http://www.asedcare.org/"] -->|"301"| W2["https://www.asedcare.org/"]
    W2 -->|"301"| HTTPS
    W3["https://www.asedcare.org/"] -->|"301"| HTTPS
    HTTPS --> OK["200"]

    SM["/sitemap.xml"] -->|"301"| SMW["/wp-sitemap.xml"]
    ADM["/wp-admin/"] -->|"302"| LOGIN["/wp-login.php?redirect_to=…&reauth=1"]
    NS["/notre-mission (sans slash)"] -->|"301"| NS2["/notre-mission/"]
    DS["//notre-vision/ (double slash)"] -->|"301"| NV["/notre-vision/"]
    PID["/?p=94"] -->|"301"| HTTPS
    MAILWEB["https://mail.asedcare.org/"] -->|"301"| HTTPS

    CASE["/Notre-mission/ , /NOUS-CONTACTER/"] -->|"200 — pas de redirect<br/>canonical en minuscules"| OK
    LANG["/?lang=en , /?lang=fr"] -->|"200 — GTranslate JS<br/>canonical = /"| OK
    ENFR["/en/ , /fr/"] -->|"404"| NF["Page introuvable"]
    UNKNOWN["/cette-page-nexiste-pas/"] -->|"404 — vrai 404"| NF
    XMLRPC["/xmlrpc.php"] -->|"405"| METHOD["Méthode non autorisée"]
```

| URL d'entrée | Statut | Destination / observation |
|---|---|---|
| `http://asedcare.org/` | 301 | `https://asedcare.org/` |
| `http://www.asedcare.org/` | 301 | `https://www.asedcare.org/` puis 301 vers l'apex (2 sauts) |
| `https://www.asedcare.org/` | 301 | `https://asedcare.org/` |
| `https://asedcare.org/sitemap.xml` | 301 | `https://asedcare.org/wp-sitemap.xml` |
| `https://asedcare.org/wp-admin/` | 302 | `wp-login.php?redirect_to=…&reauth=1` |
| `/notre-mission` (sans `/`) | 301 | `/notre-mission/` |
| `//notre-vision/` (double `/`) | 301 | `/notre-vision/` |
| `/?p=94` | 301 | `/` |
| `mail.asedcare.org/` | 301 | `/` |
| `/Notre-mission/`, `/NOUS-CONTACTER/`, `/Projets-et-programmes/` | **200** | Aucune redirection ; `<link rel="canonical">` renvoie vers la version minuscule → contenu dupliqué toléré |
| `/en/`, `/fr/` | 404 | GTranslate n'utilise **pas** de structure d'URL (`url_structure: "none"`) |
| `/cette-page-nexiste-pas/` | 404 | Vrai 404 (pas un soft 404) |
| `/xmlrpc.php` | 405 | — |

Les 18 pages canoniques répondent toutes **200** avec un canonical identique à leur URL (sauf l'accueil, dont le canonical est `/`).

---

## 4. Pages et « pages imbriquées »

### 4.1 Inventaire complet (18 pages WordPress, `parent = 0` pour toutes)

| ID | Titre | URL | Dernière modif. | Rôle |
|---:|---|---|---|---|
| 94 | Accueil | `/` | 2023-07-11 | Page d'accueil (shortlink `?p=94`) |
| 7 | Notre association | `/notre-association/` | 2020-06-26 | Menu principal |
| 9 | Réalisations | `/realisations/` | 2020-06-26 | Orpheline du menu, galerie/projets |
| 11 | Donner | `/donner/` | 2018-03-22 | Ancienne page de don (legacy) |
| 13 | Partenariats | `/partenariats/` | 2019-01-23 | Menu principal |
| 22 | Qui sommes-nous? | `/qui-sommes-nous/` | 2018-03-20 | Ancienne page (legacy) |
| 24 | Notre vision | `/notre-vision/` | 2020-06-26 | Sous-menu « Notre association » |
| 26 | Notre mission | `/notre-mission/` | 2020-06-26 | Sous-menu « Notre association » |
| 28 | Notre équipe | `/notre-equipe/` | 2020-06-26 | Sous-menu « Notre association » |
| 30 | Actualités | `/actualites/` | 2021-05-02 | Menu principal (page statique, 0 article) |
| 32 | Projets et Programmes | `/projets-et-programmes/` | 2020-06-26 | Sous-menu « Notre association » |
| 34 | Faire un geste | `/faire-un-don/` | 2020-06-26 | Menu principal — formulaire GiveWP |
| 38 | Nous contacter | `/nous-contacter/` | 2020-06-26 | Sous-menu — formulaire CF7 ID 490 |
| 168 | Parrainer un enfant | `/parrainer-un-enfant/` | 2018-03-20 | Page de parrainage (legacy) |
| 653 | Donation Confirmation | `/donation-confirmation/` | 2018-03-22 | Page système GiveWP |
| 654 | Donation Failed | `/donation-failed/` | 2018-03-22 | Page système GiveWP |
| 655 | Donation History | `/donation-history/` | 2018-03-22 | Page système GiveWP |
| 1391 | Donor Dashboard | `/donor-dashboard/` | 2021-05-07 | Espace donateur GiveWP |

### 4.2 Arborescence réelle (menus) et pages orphelines

```mermaid
flowchart TD
    ACC["Accueil — /"]
    ACC --> ASSOC["Notre association"]
    ACC --> PART["Partenariats"]
    ACC --> ACTU["Actualités"]
    ACC --> GESTE["Faire un geste — /faire-un-don/"]

    ASSOC --> EQ["Notre équipe"]
    ASSOC --> VISION["Notre vision"]
    ASSOC --> MISSION["Notre mission"]
    ASSOC --> PROJ["Projets et Programmes"]
    ASSOC --> CONTACT["Nous contacter"]

    GESTE -. "formulaire" .-> GIVE["GiveWP<br/>confirmation / échec / historique / dashboard"]

    subgraph ORPH["Pages publiées mais hors menu"]
        ORPH1["Réalisations"]
        ORPH2["Donner"]
        ORPH3["Qui sommes-nous?"]
        ORPH4["Parrainer un enfant"]
    end

    subgraph SYS["Routes système (non pages)"]
        SYS1["/author/paul/"]
        SYS2["/feed/ · /comments/feed/"]
        SYS3["/wp-json/ + routes REST"]
        SYS4["/wp-login.php · /xmlrpc.php"]
        SYS5["/wp-sitemap.xml · pages + users"]
    end

    ACC -. "non liées depuis le menu" .-> ORPH
    ACC -. .-> SYS
```

> **Important** : WordPress déclare `parent: 0` pour les 18 pages. « Notre équipe », « Notre vision », etc. ne sont donc pas des enfants WordPress de « Notre association » : ce sont des **entrées de menu** imbriquées visuellement. Il n'y a ni profondeur d'URL (`/notre-association/notre-vision/`), ni page fille, ni archive d'articles.

### 4.3 Routes système et fichiers publics

| Route | Statut | Détail |
|---|---|---|
| `/wp-sitemap.xml` | 200 | Index : `wp-sitemap-posts-page-1.xml` (18 URL) + `wp-sitemap-users-1.xml` (1 URL) |
| `/wp-sitemap-posts-page-1.xml` | 200 | Toutes les pages, `lastmod` entre 2018 et 2023 |
| `/wp-sitemap-users-1.xml` | 200 | `/author/paul/` uniquement |
| `/sitemap_index.xml` | 404 | Ancien format Yoast absent |
| `/feed/`, `/comments/feed/` | 200 | Flux RSS (0 article) |
| `/author/paul/` | 200 | Archive de l'unique utilisateur |
| `/wp-json/` | 200 | API REST publique, 19 namespaces |
| `/wp-login.php` | 200 | Page de connexion |
| `/xmlrpc.php` | 405 | Présent mais protégé au niveau méthode |

`robots.txt` :

```
User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

Sitemap: https://asedcare.org/wp-sitemap.xml
```

---

## 5. Liens, médias et dépendances externes

| Cible | Type | État observé |
|---|---|---|
| `www.enfantdemuni.org//notre-vision/`, `www.enfantdemuni.org//notre-mission/`, `www.enfantdemuni.org//realisations/` | 3 liens depuis les pages ASED | **DNS NXDOMAIN** → liens morts |
| `www.enfantdemuni.org//wp-content/uploads/2018/02/Picture1-1-300x271.png` et `.../Enfts-ASED-mangent-300x225.jpg` | 2 images chaînées | **DNS NXDOMAIN** → images cassées |
| `www.enfantdemuni.com/wp-content/uploads/2023/07/Video-...mp4` | Vidéo chaînée en **HTTP** | 200 en HTTP ; le HTTPS échoue (`SEC_E_WRONG_PRINCIPAL`) → contenu mixte bloqué en HTTPS |
| `facebook.com/ASED.BAMAKO.MALI` | Réseau social | 200 |
| `facebook.com/ASEDMALI/` | Réseau social | 301 → `facebook.com/ased.mali/` |
| `mailto:asedkidal@yahoo.fr` | Contact | Adresse obfusquée en entités HTML (plusieurs variantes d'encodage selon les pages) |
| `gmpg.org/xfn/11` | XFN | Référence de classe CSS, pas une ressource chargée |
| `cdn.gtranslate.net` | `dns-prefetch` | Hint uniquement ; aucun asset chargé depuis ce domaine lors de notre passage |

Médias : l'API annonce **79** éléments dans la médiathèque. Les 18 pages analysées référencent 30 fichiers locaux distincts : `uploads/2018` (8), `uploads/2021` (11), `uploads/2023` (1), `uploads/2026` (1) et `uploads/elementor` (9). Le favicon actuel est `cropped-ASED-Care-Site-Icon-512-*.png` (2026/10).

Internationalisation : GTranslate widget `gtranslateSettings['59201364']` (un autre identifiant `22280679` apparaît sur la variante `?lang=en`), langues `["en","fr"]`, `default_language: "fr"`, `detect_browser_language: 1`, `url_structure: "none"`. **Aucun `hreflang`** dans le HTML.

Formulaires identifiés :
- Contact Form 7 : `wpcf7-f490-p38-o1` sur `/nous-contacter/` (formulaire 490, page 38).
- GiveWP : classes `give-form` sur `/faire-un-don/` et pages de résultat ; l'API `givewp/v3/forms` est publique mais ne liste pas de formulaire (réponse vide).
- WPForms : chargé globalement (namespace + assets), aucun formulaire visible détecté dans les pages analysées.

---

## 6. Écart avec l'application React actuelle

Le projet `asedcare-site` contient 12 routes. Comparaison avec les 18 pages d'origine :

| Pages d'origine absentes du React | Ancien rôle | Suggestion |
|---|---|---|
| `/realisations/` | Galerie / réalisations | Correspond à notre `/galerie` — prévoir une redirection |
| `/donner/` | Ancien don | 301 → `/faire-un-don` |
| `/qui-sommes-nous/` | Ancienne présentation | 301 → `/notre-association` |
| `/donation-confirmation/` | Retour de don | Page de confirmation à créer ou 301 |
| `/donation-failed/` | Échec de don | 301 ou page d'erreur dédiée |
| `/donation-history/` | Historique des dons | Espace donateur à recréer ou retirer |
| `/donor-dashboard/` | Tableau de bord donateur | Espace donateur à recréer ou retirer |

Les 7 slugs absents du React sont donc : `/realisations/`, `/donner/`, `/qui-sommes-nous/`, `/donation-confirmation/`, `/donation-failed/`, `/donation-history/`, `/donor-dashboard/`. À l'inverse, la route React `/galerie` n'existe pas sur l'ancien site : elle reprend le rôle de `/realisations/`. `/parrainer-un-enfant/` est déjà présent dans les deux versions.

Autre point : le fallback `*` de `src/App.tsx` renvoie vers l'accueil. Les anciennes URL non migrées ne produiront donc pas de 404 explicite côté React.

---

## 7. Pistes d'amélioration

**Priorité 1 — Redirections et référencement**
1. Créer une route 404 réelle (`*` → page `NotFound`) au lieu du renvoi vers l'accueil.
2. Reproduire les 301 utiles à l'hébergement (`http`→`https`, `www`→apex, slash final), ou les gérer côté React avec des redirections explicites.
3. Ajouter les 301 de migration : `/donner/` → `/faire-un-don`, `/qui-sommes-nous/` → `/notre-association`, `/realisations/` → `/galerie`.
4. Transformer les variantes de casse en redirections ou les canonicaliser proprement (une seule version indexable).
5. Remplacer les liens `www.enfantdemuni.org` morts et réhéberger la vidéo `enfantdemuni.com` en local (HTTPS).

**Priorité 2 — Qualité et accessibilité**
6. Remplacer les images hotlinkées par des médias locaux récupérés puis optimisés (`public/media/`), avec repli sur placeholder si un fichier manque (décision retenue).
7. Ajouter des `hreflang` (`fr`, `en`) et un sitemap statique dans `public/` pour la version React.
8. Conserver les balises `<link rel="canonical">` sur chaque page React.

**Priorité 3 — Sécurité / hygiène (constats factuels, pas d'exploitation)**
9. Ajouter `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options` (ou CSP `frame-ancestors`), `Referrer-Policy` et une CSP adaptée aux scripts (GTranslate, GiveWP).
10. Limiter l'exposition de l'API REST (`/wp-json/`, 19 namespaces) et vérifier la nécessité de `mcp`, `wp-abilities/v1`, `elementor-mcp-composer/v1.0.19` sur un site public.
11. Désactiver XML-RPC si inutilisé (répond 405 mais reste exposé) et maintenir la protection de `/wp-admin/`.

**Priorité 4 — Contenu**
12. Médias de l'ancien site récupérés dans `public/media/` (76 fichiers image/vidéo) ; les visuels utilisés sont redimensionnés dans `public/media/optimized/`.
13. Décider du sort des 4 pages GiveWP (`donation-*` et `donor-dashboard`) : les remplacer par des pages React fonctionnelles ou les retirer du sitemap.
14. Renseigner les champs « À compléter » de l'équipe et les coordonnées réelles (aucun nom inventé jusqu'ici).

---

## 8. Méthode et limites

- Requêtes DNS : `Resolve-DnsName` (A, AAAA, CNAME, MX, TXT, NS, SOA, PTR).
- HTTP : `curl.exe -I` (en-têtes, statuts, chaînes de redirections) et `curl.exe -L` (contenu des 18 pages).
- API : `GET /wp-json/`, `/wp-json/wp/v2/{pages,posts,users,media,taxonomies}`, en-têtes `X-WP-Total`.
- Sitemaps : `wp-sitemap.xml`, `wp-sitemap-posts-page-1.xml`, `wp-sitemap-users-1.xml`.
- Certificats : `crt.sh/?q=%25.asedcare.org&output=json`.
- **Limites** : recon publique uniquement ; aucun accès au panneau d'hébergement, à la base de données ou à l'admin WordPress ; les versions sans `ver=` dans les assets n'ont pas pu être déterminées ; les pages protégées ou derrière un formulaire n'ont pas été testées.

*Instantané au 27/11/2026 — les versions et statuts peuvent évoluer.*

---

## 9. Extension ASED USA (branche `asedcare/usa`)

La branche `asedcare/usa` reprend les mêmes composants et les mêmes types de pages que le site Mali, sous le préfixe `/usa`. Les contenus FR/EN sont définis dans `src/i18n/usa.ts` et fusionnés avec les traductions principales dans `src/i18n/LanguageContext.tsx` : toute clé non redéfinie reste héritée du site Mali.

```mermaid
flowchart LR
    U["Visiteur"] --> R{"URL"}
    R -->|"/" et pages standards| M["Site Mali<br/>ASED Care — Kidal"]
    R -->|"/usa" et pages /usa/*| USA["Section USA<br/>ASED USA — vêtements, repas, loisirs"]
    M --> S["Switch header/footer<br/>→ ASED USA"]
    USA --> S2["Switch header/footer<br/>→ Retour au Mali"]
    USA --> F["Formulaires démo<br/>USD, aucun paiement réel"]
    USA --> SEO["SEO dédié<br/>titres, canonical, sitemap /usa/*"]
```

- Navigation, liens internes et CTA sont préfixés automatiquement via `href()` du contexte de langue.
- Les redirections historiques sont aussi disponibles sous `/usa` (`/usa/donner` → `/usa/faire-un-don`, etc.).
- Les pages système GiveWP (`donation-*`, `donor-dashboard`) existent également en version USA avec des textes adaptés.
- Les médias restent locaux (`public/media/`) ; la galerie USA précise qu'il s'agit de photos d'illustration d'ASED Care en attendant des visuels des activités américaines.
- L'équipe USA et les actualités USA sont volontairement marquées « À compléter » : aucun nom ou événement n'a été inventé.
