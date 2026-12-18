# Soumission

**Soumissions et factures pro avec TPS/TVQ, signées par le client en un lien.**
*Professional GST/QST quotes and invoices, signed by the client through a single link.*

▶ **Live : https://zito7.github.io/soumission/**

---

## Français

Soumission est un outil web gratuit pour les entrepreneurs, travailleurs autonomes et PME du Québec qui préparent des devis et des factures.

- **Taxes canadiennes exactes** : TPS 5 % + TVQ 9,975 % calculées séparément, TVH (ON, N.-B., N.-É., Î.-P.-É., T.-N.-L.), TVP/TVD (C.-B., MB, SK), ou aucune taxe (petit fournisseur). Lignes non taxables, rabais, acompte, montant déjà payé, solde.
- **Mentions requises** : numéros de TPS, de TVQ et licence RBQ sur chaque document.
- **Signature du client sans serveur** : un lien contient la soumission (compressée dans l'URL). Le client l'ouvre sur son téléphone, signe au doigt, et renvoie un lien signé que vous collez dans l'app : la soumission passe à « Acceptée ».
- **Soumission → facture** en un clic, numérotation automatique (S-2026-001, F-2026-001).
- **Aperçu imprimable** format Lettre, PDF via « Imprimer », logo et couleur de l'entreprise.
- **Mes documents** : recherche, statuts (brouillon, envoyée, acceptée, payée, en retard), sommes à recevoir, export CSV pour le comptable, sauvegarde/restauration JSON.
- **Bilingue** : interface et document en français ou en anglais, indépendamment.
- **Confidentiel** : tout reste dans le navigateur (localStorage). Aucun compte, aucun suivi, aucun serveur. [Politique de confidentialité](https://zito7.github.io/soumission/privacy.html) bilingue et bouton « Effacer toutes mes données ».

## English

Soumission is a free web tool for Quebec and Canadian contractors, freelancers and small businesses: exact GST/QST/HST/PST quotes and invoices, a client e‑signature link that needs no server, quote‑to‑invoice in one click, printable PDF, CSV export for your bookkeeper. French first, with an English toggle. Everything stays in your browser.

## Pour qui / Who it's for

Entrepreneurs en rénovation, paysagistes, déneigeurs, électriciens, plombiers, photographes, traiteurs, consultants : toute personne qui envoie une soumission puis une facture au Québec.

## Comment ça peut rapporter / How it could make money

1. **Version Pro (abonnement 9 $/mois)** : synchronisation entre appareils, rappels automatiques de paiement, paiement en ligne par carte sur la facture, modèles multiples.
2. **Marque blanche pour associations** (associations d’entrepreneurs, chambres de commerce) : outil aux couleurs de l'association offert aux membres.
3. **Service sur mesure** : installer l'outil avec le logo, les conditions et la liste de prix d'une entreprise, et l'héberger sur son propre domaine.
4. **Porte d'entrée vers des clients** : chaque lien de signature affiche « Fait avec Soumission », ce qui ramène de nouveaux utilisateurs.

## Sécurité / Security

Aucun serveur, compte, base de données ou API : la plupart des attaques web (requêtes HTTP, connexion, jetons, GraphQL, RLS, cache, WebSocket…) n'ont rien à viser. Ce qui reste est protégé :

- **Données importées validées** : chaque lien, sauvegarde JSON ou donnée locale est nettoyé (types, longueurs, formats) avant usage, et tout le texte est échappé à l'affichage. Un lien piégé ne peut pas exécuter de code.
- **Politique de sécurité du contenu (CSP)** : seuls les scripts du site peuvent s'exécuter ; aucune connexion réseau sortante.
- **Liens signés vérifiés** : une empreinte SHA-256 du contenu est comparée à votre soumission ; un lien dont un prix ou une ligne a été modifié est refusé.
- **Taille limitée** : liens et fichiers trop volumineux refusés (pas de « bombe » de décompression).
- **Export CSV protégé** contre l'injection de formules dans Excel.
- **Caractères invisibles d'inversion de texte** retirés des noms (anti-usurpation).

> La signature par lien est une preuve d'acceptation pratique, pas une signature électronique certifiée.

## Technique

HTML, CSS et JavaScript purs, sans dépendance. Compression `deflate-raw` (CompressionStream) pour les liens, signature vectorielle en SVG (≈ 1,4 ko par lien signé), hébergé sur GitHub Pages.

> Les taux de taxe sont ceux en vigueur à la date de publication (décembre 2026). Vérifiez-les auprès de Revenu Québec et de l'ARC. Cet outil ne remplace pas un conseil comptable.

---

© zito7. All rights reserved.
