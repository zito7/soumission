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

## Technique

HTML, CSS et JavaScript purs, sans dépendance. Compression `deflate-raw` (CompressionStream) pour les liens, signature vectorielle en SVG (≈ 1,4 ko par lien signé), hébergé sur GitHub Pages.

> Les taux de taxe sont ceux en vigueur à la date de publication (décembre 2026). Vérifiez-les auprès de Revenu Québec et de l'ARC. Cet outil ne remplace pas un conseil comptable.

---

© zito7. All rights reserved.
