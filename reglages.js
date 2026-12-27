/* ============================================================
   RÉGLAGES — page de vente Mohamed. Tout ce qui reste à brancher est ici.
   Lu par index.html (la page) et merci.html (la confirmation).
   ============================================================ */

/* Enregistrement des leads : table `leads` de la base du CRM de Mohamed
   (../CRM/supabase/INSTALLATION.sql, la même base que le CRM et
   l'espace membre). La clé anon est PUBLIQUE par conception
   (insertion seule, aucune lecture). Jamais la clé service_role ici.
   Vide = le formulaire n'envoie rien et le dit.
   [À FOURNIR : projet Supabase de Mohamed] */
var SUPABASE_URL      = 'https://oqtketmrggtzumwjawmb.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xdGtldG1yZ2d0enVtd2phd21iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzODU0NDAsImV4cCI6MjExMzk2MTQ0MH0.TfMiCKg4g8T4XDwQ5h5N2itj4QxLB5sqzyv42EIHWrY';

/* Chaque lead part avec cette source. */
var SOURCE = 'mohamed';

/* Le prénom affiché (formulaire, « Qui est … », FAQ, confirmation).
   `photo` : le portrait de la section « Qui est Mohamed » (vertical 4:5).
   Photos reprises de son compte Instagram @fmm7md_ le 27/12 (originaux dans
   ../sources-brutes/instagram/). Le rond du formulaire (img/mohamed-rond.jpg)
   et le fond du cadre vidéo (img/mohamed-vsl.jpg) sont posés dans la page.
   [À VALIDER par Mohamed : le choix des photos] */
var CREATEUR = { nom: 'Mohamed', photo: 'img/mohamed-portrait.jpg', rond: '' };

/* La vidéo de vente, en format PORTRAIT (9:16), chargée au clic seulement (vitesse de la page).
   Remplir UN des trois : identifiant YouTube, identifiant Vimeo (chiffres),
   ou chemin d'un MP4. `affiche` : image d'attente 1080 × 1920.
   Nouvelle vidéo = nouveau nom de fichier (cache de 7 jours).
   Vide = un emplacement « Vidéo bientôt en ligne » à la place.
   [À FOURNIR : la VSL de Mohamed (script « Lance ton activité avec l'IA », 2 min 15)] */
var VIDEO = { youtube: '', vimeo: '', fichier: '', affiche: '' };

/* Pixel Meta : vide = rien n'est chargé.
   PageView à l'arrivée, Lead à l'envoi du formulaire.
   [À FOURNIR : ID du pixel Meta de Mohamed] */
var PIXEL_META = '';

/* Pages légales. */
var LIENS = { mentions: 'legal.html#mentions', cgv: 'legal.html#cgv', confidentialite: 'legal.html#confidentialite' };

/* Le CRM, plus tard. Appelée après l'enregistrement du lead dans la table
   `leads`, avec le lead complet. Vide pour l'instant : le jour où on branche
   un CRM, tout se passe ici, sans toucher au reste de la page.
   Doit renvoyer une promesse ; une erreur ici ne bloque jamais l'élève. */
function sendLeadToCrm(lead){
  return Promise.resolve();
}

