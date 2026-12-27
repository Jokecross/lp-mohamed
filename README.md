# Page de vente — Mohamed

Promesse (script VSL « Lance ton activité avec l'IA ») : créer des sites et des applis
avec l'IA pour les commerces de sa ville, sans savoir coder. Un seul objectif : le
formulaire (« Je réserve mon appel »). Un sales rappelle, puis ouvre l'espace membre.

```
index.html       la page : la structure de toutes nos pages clients, habillée avec la DA de ses vidéos
page.js          comportement : apparitions, vidéo au clic, suivi des sources, formulaire, envoi du lead
merci.html       confirmation « Merci beaucoup. Garde ton téléphone à la main. »
legal.html       mentions, CGV, confidentialité (trame à faire relire)
reglages.js      tout ce qui reste à brancher (Supabase, pixel, vidéo, photos)
mohamed.css      la charte : crème #F7F5EF, marine #14182B, barres dorées #E9BC5A, décor pêche de son studio
version-1/ -2/   deux essais refusés par Martin le 27/12 (CSS de Tobias recoloré ; page réinventée), hors site
videos/          la VSL, quand elle sera fournie
img/             logo (initiale), image de partage
fonts/           polices en local (OFL) : Space Grotesk, Inter
```

En local : `python3 -m http.server 8297 --bind 127.0.0.1`, puis http://127.0.0.1:8297.
Liens courts `/nom` seulement sur Vercel (en local : `?ref=nom`). `?test=1` marque le lead « test ».

Le lead part avec `source = 'mohamed'`, la réponse à « Où en es-tu ? » (`situation`),
le pays et l'accord d'appel. Base : `../CRM/supabase/INSTALLATION.sql`.

Règles de la page (celles du script VSL) : le logiciel n'est jamais nommé (« logiciel IA
partenaire ») ; « Collaboration commerciale » affichée ; aucun montant gagné, aucune
promesse de revenus ; aucun témoignage sans accord écrit du membre.
