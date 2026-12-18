// Questions du module « Repérer un e-mail suspect ».
//
// Un e-mail : fromName, fromAddress, to, subject, date, body, attachments.
// body est une liste de paragraphes ; chaque paragraphe est une liste de morceaux :
//   - une chaîne : texte simple ;
//   - { t, zone?, href?, button? } : `zone` rend le morceau cliquable (type "spot"),
//     `href` en fait un lien dont la vraie adresse s'affiche au survol.
// fromZone et attachments[].zone rendent aussi l'expéditeur et les pièces jointes cliquables.
//
// type "spot" : `zones` décrit chaque zone : suspect (vrai indice) ou non (leurre), et pourquoi.
// type "verdict" : answer vaut "phish" (arnaque) ou "legit" (légitime).

const ME = 'camille.martin@exemple.be'

export const emailQuestions = [
  {
    type: 'spot',
    email: {
      fromName: 'bpost',
      fromAddress: 'noreply@bpost-colis-be.com',
      fromZone: 'from',
      to: ME,
      subject: 'Votre colis est en attente : action requise',
      date: 'Aujourd’hui, 09:14',
      body: [
        [{ t: 'Cher client,', zone: 'greeting' }],
        [
          'Votre colis ',
          { t: 'n° BE-48213-77', zone: 'number' },
          ' n’a pas pu être livré car ',
          { t: 'des frais de port de 1,99 € n’ont pas été réglés', zone: 'fees' },
          '.',
        ],
        [{ t: 'Sans paiement sous 24 heures, votre colis sera renvoyé à l’expéditeur.', zone: 'urgency' }],
        [{ t: 'Payer 1,99 €', zone: 'link', href: 'https://bpost-colis-be.com/paiement', button: true }],
        [{ t: 'Merci de votre confiance, l’équipe bpost', zone: 'signature' }],
      ],
    },
    zones: {
      from: { suspect: true, why: 'Le nom affiché dit « bpost », mais l’adresse se termine par bpost-colis-be.com, pas par bpost.be. Regarde toujours l’adresse, pas le nom.' },
      greeting: { suspect: false, why: '« Cher client » n’est pas un indice : beaucoup de vraies entreprises écrivent ainsi. Et un pirate peut aussi connaître ton nom.' },
      fees: { suspect: true, why: 'Un petit montant inattendu : le but n’est pas de te prendre 1,99 €, mais de récupérer ta carte bancaire.' },
      urgency: { suspect: true, why: 'Un délai très court et une menace servent à te faire agir sans réfléchir.' },
      link: { suspect: true, why: 'Survole le bouton : il mène vers bpost-colis-be.com, pas vers bpost.be.' },
      number: { suspect: false, why: 'Un numéro de suivi donne l’air officiel, mais il est facile à inventer : ce n’est ni une preuve, ni un indice.' },
      signature: { suspect: false, why: 'Une signature se recopie en deux secondes : elle ne prouve rien, dans un sens comme dans l’autre.' },
    },
    explanation: 'bpost n’envoie pas de lien de paiement pour des frais de port surprise. En cas de doute, suis ton colis sur le site officiel, en tapant toi-même bpost.be.',
  },
  {
    type: 'verdict',
    email: {
      fromName: 'Google',
      fromAddress: 'no-reply@accounts.google.com',
      to: ME,
      subject: 'Alerte de sécurité',
      date: 'Hier, 21:47',
      body: [
        ['Bonjour Camille,'],
        ['Une nouvelle connexion à votre compte Google a été détectée sur un appareil Windows.'],
        ['Si c’était vous, vous n’avez rien à faire. Sinon, nous vous aiderons à sécuriser votre compte.'],
        [{ t: 'Vérifier l’activité', href: 'https://myaccount.google.com/notifications', button: true }],
        ['Vous pouvez aussi consulter l’activité de sécurité sur myaccount.google.com.'],
        ['L’équipe Comptes Google'],
      ],
    },
    answer: 'legit',
    explanation: 'Cet e-mail est légitime : il vient de accounts.google.com, il ne demande ni mot de passe ni paiement, et le bouton mène à myaccount.google.com. Le réflexe le plus sûr reste quand même d’aller vérifier toi-même sur ton compte, sans cliquer.',
  },
  {
    type: 'spot',
    email: {
      fromName: 'SPF Finances',
      fromAddress: 'remboursement@finances-belgique.org',
      fromZone: 'from',
      to: ME,
      subject: 'Remboursement d’impôt en attente',
      date: 'Lundi, 14:02',
      body: [
        [{ t: 'Cher contribuable,', zone: 'greeting' }],
        ['Après le calcul annuel de vos impôts, ', { t: 'vous avez droit à un remboursement de 247,80 €', zone: 'bait' }, '.'],
        ['Pour le recevoir, ', { t: 'confirmez votre numéro de carte bancaire et votre code secret', zone: 'card' }, ' sur notre plateforme sécurisée.'],
        [{ t: 'Recevoir mon remboursement', zone: 'link', href: 'https://myminfin-remboursement.com/formulaire', button: true }],
        [{ t: 'Cette demande expire dans 48 heures.', zone: 'urgency' }],
        [{ t: 'Service public fédéral Finances', zone: 'signature' }],
      ],
    },
    zones: {
      from: { suspect: true, why: 'Le vrai SPF Finances utilise le domaine finances.belgium.be, pas finances-belgique.org.' },
      bait: { suspect: true, why: 'Une bonne nouvelle inattendue (remboursement, gain, cadeau) est un appât classique.' },
      card: { suspect: true, why: 'Aucune administration et aucune banque ne te demandera jamais ton code secret. Jamais.' },
      link: { suspect: true, why: 'Le bouton mène vers myminfin-remboursement.com. Le vrai MyMinfin est sur myminfin.be.' },
      urgency: { suspect: true, why: 'Encore un délai pour te presser : une vraie administration te laisse le temps.' },
      greeting: { suspect: false, why: 'Une formule générale n’est pas un indice suffisant à elle seule : de vrais organismes l’utilisent aussi.' },
      signature: { suspect: false, why: 'Le nom officiel en bas de page se recopie facilement : il ne prouve rien.' },
    },
    explanation: 'Un remboursement d’impôt arrive directement sur ton compte bancaire, sans rien te demander. Pour vérifier, connecte-toi toi-même à myminfin.be.',
  },
  {
    type: 'verdict',
    email: {
      fromName: 'Microsoft Outlook',
      fromAddress: 'admin@mail-quota365.net',
      to: ME,
      subject: 'Votre boîte mail est pleine à 99 %',
      date: 'Aujourd’hui, 07:31',
      body: [
        ['Bonjour,'],
        ['Votre espace de stockage est presque plein. Les nouveaux messages seront bloqués et vos anciens e-mails supprimés dans les prochaines heures.'],
        ['Pour éviter la perte de vos données, connectez-vous pour obtenir 50 Go gratuits :'],
        [{ t: 'Obtenir plus d’espace', href: 'https://outlook-storage-upgrade.web.app/login', button: true }],
        ['© Microsoft Corporation. Tous droits réservés.'],
      ],
    },
    answer: 'phish',
    explanation: 'Arnaque : l’adresse est mail-quota365.net, pas microsoft.com, la menace de suppression crée l’urgence, et le bouton mène vers outlook-storage-upgrade.web.app, une fausse page qui volera ton mot de passe. Les pirates hébergent souvent leurs pages sur des services gratuits comme web.app.',
  },
  {
    type: 'spot',
    email: {
      fromName: 'Service Comptabilité',
      fromAddress: 'compta.recouvrement2026@gmail.com',
      fromZone: 'from',
      to: ME,
      subject: 'RAPPEL FINAL : facture impayée n° 2026-1187',
      date: 'Mardi, 16:55',
      body: [
        ['Madame, Monsieur,'],
        ['Malgré nos rappels, ', { t: 'la facture ci-jointe reste impayée', zone: 'invoice' }, '.'],
        [{ t: 'Sans règlement sous 72 heures, le dossier sera transmis à un huissier, avec des frais supplémentaires.', zone: 'threat' }],
        ['Ouvrez la pièce jointe pour consulter le détail et les modalités de paiement.'],
        [{ t: 'Nous restons à votre disposition pour toute question.', zone: 'closing' }],
        ['Le Service Comptabilité'],
      ],
      attachments: [{ name: 'Facture_2026-1187.zip', zone: 'attachment' }],
    },
    zones: {
      from: { suspect: true, why: 'Une entreprise qui réclame une facture écrit depuis son propre domaine, pas depuis une adresse Gmail.' },
      invoice: { suspect: true, why: 'Quelle facture ? Aucune entreprise, aucun produit n’est nommé. C’est un appât pour te faire ouvrir la pièce jointe.' },
      threat: { suspect: true, why: 'Huissier, frais supplémentaires : la peur pousse à ouvrir sans réfléchir.' },
      attachment: { suspect: true, why: 'Un fichier .zip inattendu peut contenir un programme malveillant. Une vraie facture vient d’une entreprise que tu connais.' },
      closing: { suspect: false, why: 'Une formule de politesse n’est ni une preuve, ni un indice.' },
    },
    explanation: 'N’ouvre jamais une pièce jointe que tu n’attendais pas. Si tu as un doute sur une vraie dette, contacte l’entreprise avec les coordonnées que tu connais déjà, pas celles de l’e-mail.',
  },
  {
    type: 'verdict',
    email: {
      fromName: ME,
      fromAddress: ME,
      to: ME,
      subject: 'Votre compte a été piraté',
      date: 'Dimanche, 03:12',
      body: [
        ['Bonjour,'],
        ['Je suis un hacker et j’ai pris le contrôle de votre ordinateur il y a plusieurs mois. Comme preuve, je vous écris depuis votre propre adresse e-mail.'],
        ['J’ai enregistré des vidéos compromettantes de vous avec votre webcam. Si vous ne versez pas 800 € en bitcoins dans les 48 heures, je les enverrai à tous vos contacts.'],
        ['N’essayez pas de me signaler à la police, je le saurai.'],
      ],
    },
    answer: 'phish',
    explanation: 'C’est un chantage au bluff, envoyé à des milliers de personnes. Falsifier l’adresse de l’expéditeur est facile : ça ne prouve pas que ton compte est piraté. Ne paie pas et ne réponds pas. Par précaution, change ton mot de passe s’il apparaît dans le message.',
  },
  {
    type: 'spot',
    email: {
      fromName: 'Julie Dupont',
      fromAddress: 'julie.dupont@gmail.com',
      fromZone: 'from',
      to: ME,
      subject: 'Besoin d’aide urgent',
      date: 'Aujourd’hui, 11:20',
      body: [
        ['Coucou,'],
        [{ t: 'Je suis coincée à l’étranger, on m’a volé mon portefeuille et mon téléphone.', zone: 'story' }],
        [{ t: 'Peux-tu m’acheter 300 € de cartes prépayées Paysafecard et m’envoyer les codes par e-mail ?', zone: 'payment' }],
        [{ t: 'Je te rembourse dès mon retour, promis. N’en parle à personne, j’ai trop honte.', zone: 'secret' }],
        [{ t: 'Bisous, Julie', zone: 'signature' }],
      ],
    },
    zones: {
      story: { suspect: true, why: 'Une histoire de détresse qui t’empêche d’appeler pour vérifier : le téléphone « volé » tombe bien.' },
      payment: { suspect: true, why: 'Cartes prépayées et codes : intraçable et sans retour possible. C’est le moyen de paiement préféré des escrocs.' },
      secret: { suspect: true, why: 'Demander le secret empêche quelqu’un d’autre de t’ouvrir les yeux.' },
      from: { suspect: false, why: 'C’est bien l’adresse de Julie… mais son compte a été piraté. Un expéditeur connu ne garantit pas que c’est lui qui écrit.' },
      signature: { suspect: false, why: 'Le ton et la signature imitent Julie : facile quand on a accès à ses anciens messages.' },
    },
    explanation: 'Le bon réflexe : contacte Julie par un autre moyen (appel, autre messagerie, un proche) avant de faire quoi que ce soit.',
  },
]
