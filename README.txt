MASTER MOHAMED — SITE FRONTEND COMPLET (PROTOTYPE)

Pages :
- index.html : accueil
- profile.html : présentation
- tv.html : MASTER TV (maquette lecteur / programmes)
- vip.html : accès VIP de démonstration
- booking.html : formulaire de demande de rendez-vous
- gallery.html : galerie placeholder
- contact.html : formulaire de contact de démonstration
- legal.html : mentions et règles
- admin/dashboard.html : tableau de bord local de démonstration

Démarrage :
1. Décompresser le dossier.
2. Ouvrir dans VS Code.
3. Lancer index.html avec Live Server.

Fonctions disponibles :
- Navigation responsive.
- Confirmation d'âge de démonstration mémorisée dans la session.
- Code VIP de démonstration : MASTER2026.
- Demandes de réservation enregistrées dans localStorage.
- Tableau admin qui affiche les demandes enregistrées dans le même navigateur.
- Formulaire contact avec confirmation visuelle.

Limites importantes :
- Ce projet est uniquement frontend. Le code VIP est visible dans js/main.js et ne protège aucun contenu réel.
- Les formulaires ne transmettent aucune donnée au serveur et n'envoient aucun email.
- Le tableau de bord n'est pas authentifié et ne doit pas être publié comme outil d'administration.
- MASTER TV ne diffuse pas de vrai live. Un fournisseur de streaming et une intégration serveur sont nécessaires.
- Les images de fond et les polices sont chargées depuis des services externes ; remplacez-les par des fichiers dont vous détenez les droits si besoin.
- Avant publication : ajouter un backend, authentification admin, contrôle d'accès serveur, stockage sécurisé, politique de confidentialité, conformité légale locale et vérification d'âge adaptée.
- Le site est conçu pour un univers adulte consensuel. Respecter les lois applicables, le consentement explicite et la confidentialité.


MISE À JOUR — GOOGLE, VIDÉOS VIP ET RÉSERVATION

La connexion Google a été retirée de la page Contact, comme demandé.

Vidéos VIP :
- Après le code de démonstration MASTER2026, la page affiche trois lecteurs vidéo.
- Ajoutez les fichiers correspondants dans assets/videos/.
- Cette version ne protège pas les fichiers vidéo : un backend et un stockage privé sont nécessaires pour un véritable espace VIP.

Réservation :
- Champs âge (18+), sexe/genre facultatif, centre d'intérêt à discuter.
- Nature de demande : séance réelle ou groupe VIP.
- Dates : samedi et dimanche uniquement.
- Heures proposées : 10:00 à 21:00.
- Les demandes restent non confirmées et sont stockées uniquement dans le navigateur.

Confidentialité :
L'âge, le genre et les informations sur les pratiques peuvent être sensibles. Collectez le minimum nécessaire, protégez les données, limitez leur conservation et expliquez clairement leur usage dans une politique de confidentialité conforme à la loi applicable. Ne demandez pas de détails sexuels explicites dans le formulaire.
