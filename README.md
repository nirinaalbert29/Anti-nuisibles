# Antinuisibles Paris — Module de devis en ligne

Prototype complet d'une application de gestion de devis pour une agence de désinfection/dératisation parisienne, développé avec **Next.js 15**, **Supabase** et **Tailwind CSS v4**.

## Fonctionnalités

- **Formulaire de devis multi-étapes** (3 étapes) avec validation côté client et serveur
- **Protection anti-spam** : rate limiting par IP (max 3 soumissions/heure via Supabase)
- **Sanitisation des inputs** : prévention XSS et injections avant toute insertion en base
- **API sécurisée** : `POST /api/devis` (public) + `GET /api/admin/devis` (Bearer token obligatoire)
- **Back-office** protégé par mot de passe (middleware Next.js), avec tableau paginé, recherche avec debounce 300ms, filtres par statut et changement de statut en un clic
- **Bonus** : export CSV filtré + email de confirmation automatique via Resend

---

## Lancement en local

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer les variables d'environnement

```bash
cp .env.example .env.local
```

Remplissez `.env.local` avec vos valeurs réelles.

### 3. Créer les tables Supabase

Dans l'éditeur SQL de votre projet Supabase, exécutez :

```sql
-- Table des demandes de devis
CREATE TABLE devis (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  etablissement TEXT NOT NULL,
  surface INTEGER NOT NULL,
  nuisibles JSONB NOT NULL,
  urgence TEXT NOT NULL,
  nom TEXT NOT NULL,
  email TEXT NOT NULL,
  telephone TEXT,
  message TEXT,
  statut TEXT DEFAULT 'nouveau' CHECK (statut IN ('nouveau', 'traite', 'archive'))
);

-- Table de rate limiting par IP
CREATE TABLE rate_limits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ip TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 1,
  window_start TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_rate_limits_ip ON rate_limits(ip);
CREATE INDEX idx_rate_limits_window ON rate_limits(window_start);

-- Accès via service role key uniquement (pas de RLS nécessaire)
ALTER TABLE devis DISABLE ROW LEVEL SECURITY;
ALTER TABLE rate_limits DISABLE ROW LEVEL SECURITY;
```

### 4. Démarrer le serveur de développement

```bash
npm run dev
```

L'application est accessible sur [http://localhost:3000](http://localhost:3000).

---

## Variables d'environnement

| Variable | Description | Obligatoire |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL de votre projet Supabase | ✅ |
| `SUPABASE_SERVICE_ROLE_KEY` | Clé service role Supabase (jamais exposée côté client) | ✅ |
| `ADMIN_PASSWORD` | Mot de passe du back-office `/admin` | ✅ |
| `ADMIN_API_TOKEN` | Token Bearer pour `GET /api/admin/devis` | ✅ |
| `RESEND_API_KEY` | Clé API Resend pour les emails de confirmation | ❌ |
| `RESEND_FROM_EMAIL` | Adresse d'envoi des emails | ❌ |

---

## Identifiants de test

| Accès | Valeur |
|---|---|
| Back-office (`/admin`) | Mot de passe défini dans `ADMIN_PASSWORD` |
| API Bearer token | Valeur de `ADMIN_API_TOKEN` |

Exemple de test de l'API externe :

```bash
curl -H "Authorization: Bearer <ADMIN_API_TOKEN>" \
  http://localhost:3000/api/admin/devis?statut=nouveau
```

---

## Structure du projet

```
app/
├── page.tsx                  # Page d'accueil
├── devis/page.tsx            # Formulaire multi-étapes (public)
├── admin/
│   ├── page.tsx              # Back-office (protégé par middleware)
│   ├── login/page.tsx        # Page de connexion admin
│   └── actions.ts            # Server Actions (changement de statut)
└── api/
    ├── devis/route.ts        # POST — soumission de devis
    └── admin/
        ├── devis/route.ts    # GET — liste sécurisée (Bearer token)
        ├── login/route.ts    # POST — authentification admin
        ├── logout/route.ts   # POST — déconnexion
        └── export/route.ts   # GET — export CSV (bonus)

components/
├── devis/                    # Composants du formulaire multi-étapes
└── admin/                    # Composants du back-office

lib/
├── supabase.ts               # Client Supabase (service role, server-side only)
├── validation.ts             # Validation des champs (partagée client/serveur)
├── sanitize.ts               # Sanitisation des inputs (anti-XSS)
├── rateLimit.ts              # Rate limiting par IP
└── queries.ts                # Requêtes Supabase réutilisables

middleware.ts                 # Protection des routes /admin/*
types/devis.ts                # Types TypeScript partagés
```

---

## Choix techniques

- **Next.js 15 App Router** avec Server Components pour le back-office (données fraîches à chaque requête) et Client Components uniquement là où l'interactivité l'exige (formulaire, search, pagination).
- **Server Actions** pour les mutations admin : validation de session côté serveur, zéro token exposé dans le JS client.
- **Supabase service role key** utilisée exclusivement côté serveur — jamais transmise au navigateur.
- **Tailwind CSS v4 uniquement** : aucune librairie d'UI tierce, accessibilité native.
- **Rate limiting** stocké en base avec nettoyage automatique des entrées expirées à chaque requête.
- **Sanitisation sans dépendances** : suppression des balises HTML, limitation de longueur, validation par regex — pas de `sanitize-html` pour garder le bundle léger.
- **Accessibilité** : labels associés à chaque champ, erreurs annoncées via `role="alert"`, navigation clavier complète avec `focus-visible`.

## Difficultés rencontrées

- **Tailwind CSS v4** : `bg-gradient-to-br` renommé en `bg-linear-to-br`, détecté via les diagnostics IDE et corrigé immédiatement.
- **Middleware Edge Runtime** : `Buffer` non disponible, utilisation de `btoa`/`atob` avec équivalence garantie pour les mots de passe ASCII.
- **`searchParams` asynchrones en Next.js 15** : `searchParams` est désormais une `Promise` dans les Server Components, géré avec `await searchParams`.
