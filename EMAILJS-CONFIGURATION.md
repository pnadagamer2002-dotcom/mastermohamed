# Configuration EmailJS — MASTER MOHAMED

## 1. Créer deux templates

Dans https://dashboard.emailjs.com/admin/templates, créez deux templates :

- **Notification administrateur** : copiez le contenu de `emailjs-templates/admin-notification.html`.
  - To Email : votre adresse email de réception.
  - Subject : `Nouvelle demande #{{booking_id}} — MASTER MOHAMED`
  - Reply To : `{{email}}`
- **Confirmation client** : copiez le contenu de `emailjs-templates/client-confirmation.html`.
  - To Email : `{{email}}`
  - Subject : `Votre demande a bien été reçue — MASTER MOHAMED`
  - Reply To : votre adresse email professionnelle.

## 2. Renseigner les identifiants

Ouvrez `js/email-config.js` et remplacez :

- `REMPLACER_PAR_VOTRE_PUBLIC_KEY` par la Public Key EmailJS ;
- `REMPLACER_PAR_VOTRE_SERVICE_ID` par le Service ID ;
- `REMPLACER_PAR_VOTRE_TEMPLATE_ADMIN_ID` par le Template ID administrateur ;
- `REMPLACER_PAR_VOTRE_TEMPLATE_CLIENT_ID` par le Template ID confirmation client.

## 3. Variables utilisées dans les templates

`booking_id`, `client_name`, `email`, `age`, `gender`, `telegram`, `city`, `booking_type`, `booking_date`, `booking_time` (valeur « À convenir après validation » pour une séance réelle), `booking_duration`, `message`.

Les demandes Groupe VIP affichent « Non applicable — Groupe VIP » pour la date et l'heure.

## 4. Migration Supabase

Exécutez le fichier `supabase/schema.sql` dans Supabase > SQL Editor. Il ajoute `client_email` et permet les demandes Groupe VIP sans date ni heure.

## 5. Tests avant publication

1. Testez une demande « Séance réelle » un samedi ou dimanche.
2. Testez une demande « Groupe VIP » : date et heure doivent être masquées et aucune plage horaire ne doit être envoyée à l'API.
3. Vérifiez la réception de l'email administrateur et de l'accusé client.
4. Vérifiez les journaux Vercel si un email ou l'enregistrement échoue.

Les identifiants EmailJS ne sont pas inclus dans le ZIP : ils doivent être renseignés dans votre compte. La Public Key est prévue pour le navigateur ; ne mettez jamais de clé secrète Supabase dans le code client.
