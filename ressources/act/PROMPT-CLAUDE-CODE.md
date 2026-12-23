Le projet est terminé : nous avons présenté la phase Act. Tu vas mettre à jour le site
(Astro, déjà en ligne sur Vercel) pour refléter le projet final. Le contenu du site reste en anglais.

## Ressources
Tout est dans ./ressources/act/ :
- 00-LISEZ-MOI.md : ce que contient le dossier et les décisions encore ouvertes
- data/pipeline.json : TOUS les chiffres de la présentation finale (source unique)
- content/methodology-final.md, content/act-phase.md, content/results.md
- content/blog/act-phase-beai-studio.md : nouvel article
- media/ : vidéos et captures de la démo
Lis tout avant de coder. N'invente aucun chiffre et n'arrondis rien : prends-les dans
pipeline.json. Ce qui manque reste un [TODO] visible dans le code (pas sur la page publique)
et tu le listes à la fin.

## Ce qu'il faut faire
1. Explore d'abord le dépôt (pages, composants, Content Collections, fichier de config du
   site comme site.ctaVideoUrl) et réutilise les composants et le style existants.
   Propose-moi un plan court avant de modifier.

2. Page AI & Methodology (/methodology)
   - Remplace le pipeline "candidat" de la phase Investigate par le pipeline construit :
     inputs (4) → trust gate → factory (6 étapes) → delivery (Clone Myself, AI Agent).
   - Schéma du pipeline interactif en code (pas une image) : chaque étape s'ouvre et
     montre engine, IN → OUT et ses chiffres clés.
   - Section "Live call : where the time goes" en barre empilée, et "Speed or accuracy"
     en comparaison côte à côte.
   - Tableau des licences composant par composant.
   - Garde la section Responsible AI et ajoute ce qui a été construit (trust gate,
     label "AI-generated" sur chaque image, revue humaine).
   - Ajoute un bloc compact "What we planned → what we built" (voir methodology-final.md,
     section 7), y compris ce qui n'a PAS été réalisé, présenté comme future work.
   - Supprime le bandeau "Coming soon" et la mention "pipeline still being designed".

3. Page CBL (/cbl)
   - Act passe de "Locked" à "Completed" ; Investigate passe à "Completed".
   - Nouvelle section Act à partir de act-phase.md : solution, réponse aux besoins
     client (FCT-01 à FCT-04), évaluation, challenges résolus, responsible by design,
     livrables, next steps. Garde le contenu Engage et Investigate tel quel.

4. Page Results & Demo (/results)
   - Remplace "Coming soon" par le contenu de results.md.
   - Lecteur vidéo pour les démos présentes dans media/ (preload="none", poster, pas
     d'autoplay avec son, sous-titres si un .srt est fourni). Si un fichier manque,
     n'affiche pas de carte vide : masque-la et note-la en TODO.
   - Graphique "Metrics vs reference" en barres horizontales (référence vs final),
     construit à partir de pipeline.json, accessible (valeurs lisibles en texte).
   - Ajoute un groupe "Act phase" aux chiffres clés existants.
   - Section "Limits" honnête (temps de réponse live, mode précis trop lent, etc.).

5. Accueil et éléments globaux
   - Barre de progression CBL : les 3 phases terminées.
   - Section démo de l'accueil : texte mis à jour + lien vers la démo.
   - Ajoute l'article de blog (date en TODO si absente).
   - Ajoute les encadrants de la présentation finale là où les encadrants apparaissent.

6. Corrections repérées sur le site en ligne
   - Le champ `site` d'astro.config (URL canonique et images Open Graph) pointe vers
     knowledge-revolution-fbais.vercel.app alors que le site est sur
     knowledge-revolution-site.vercel.app : corrige-le.
   - La carte de la vidéo call-to-action affiche "[TODO] Video link — site.ctaVideoUrl"
     sur la page publique : masque-la tant que le lien est vide.

## Ne change pas sans mon accord
- La liste des membres de l'équipe, le statut d'Indiana University ("potential partner"),
  l'orthographe des noms des encadrants : ce sont des décisions ouvertes (00-LISEZ-MOI.md).

## Qualité
- Responsive, prefers-reduced-motion respecté, contrastes et navigation clavier.
- Les vidéos ne doivent pas alourdir le chargement des pages.
- `npm run build` doit passer sans erreur ni lien cassé.
- À la fin : liste des fichiers modifiés, liste des [TODO] restants, et les commandes
  git pour pousser (Vercel redéploie automatiquement).
