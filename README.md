# École Iliade, site web

Nouveau site de l'École Iliade (hôtellerie et cuisine, Béjaïa), en français et en arabe.

- Next.js 16 (App Router), React 19, Tailwind CSS v4
- Pages : accueil, formations (une page par formation), admission en ligne avec reçu, l'école, actualités, contact
- Administration sur `/admin` : élèves et dossiers, inscription au guichet, comptabilité, contenu du site
- Données : Supabase (formations, actualités, témoignages, coordonnées, inscriptions, documents)

## Lancer en local

```bash
npm install
npm run dev
```

Variables d'environnement, dans `.env.local` (jamais dans le dépôt) :

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Sans ces variables, le site public fonctionne avec le contenu de `content/`, et l'inscription bascule sur WhatsApp.

## Base de données

Les migrations sont dans `supabase/migrations/`, à exécuter dans l'ordre.
