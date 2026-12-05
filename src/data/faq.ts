export interface FaqItem {
  question: string;
  answer: string;
  category: 'tarifs' | 'processus' | 'technique' | 'propriete';
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'tarifs',
    question: "Combien coûte la création d'un site ?",
    answer:
      "Nos formules débutent à 39 900 FCFA avec WEBORA START (site one-page), se poursuivent à 69 900 FCFA pour WEBORA BUSINESS (vitrine jusqu'à 4 pages) et atteignent 119 900 FCFA pour WEBORA PREMIUM (site bilingue jusqu'à 6 pages avec catalogue et formulaire avancé). Les éléments externes comme le nom de domaine, l'hébergement premium ou les e-mails professionnels payants sont toujours présentés séparément en toute transparence.",
  },
  {
    category: 'processus',
    question: 'Combien de temps faut-il pour créer un site ?',
    answer:
      'Le délai cible dépend de la formule retenue et de la réactivité lors de la validation des contenus : comptez 3 à 5 jours ouvrables pour WEBORA START, 5 à 7 jours ouvrables pour WEBORA BUSINESS et 7 à 10 jours ouvrables pour WEBORA PREMIUM.',
  },
  {
    category: 'technique',
    question: 'Dois-je posséder un nom de domaine ?',
    answer:
      "Ce n'est pas obligatoire pour démarrer la discussion. Si vous n'avez pas encore de nom de domaine (.com, .cm, etc.), nous vous conseillons sur le choix du nom disponible et nous vous accompagnons dans son enregistrement à votre propre nom, afin que vous en restiez le titulaire exclusif.",
  },
  {
    category: 'processus',
    question: 'Dois-je fournir les textes et les photographies ?',
    answer:
      "Vous pouvez nous transmettre vos informations brutes, notes vocales ou documents existants ainsi que vos photos réelles. WEBORA structure et rédige vos textes commerciaux pour les rendre clairs et convaincants. Si vous n'avez pas encore de visuels adaptés, nous pouvons intégrer des photographies professionnelles libres de droits cohérentes ou organiser une séance photo sur devis.",
  },
  {
    category: 'technique',
    question: 'Le site sera-t-il adapté aux téléphones ?',
    answer:
      "Oui, systématiquement. En Afrique, la grande majorité des visiteurs consultent les entreprises depuis un smartphone. Chaque site WEBORA est conçu en priorité pour une lecture fluide sur téléphone, tablette et ordinateur, avec des boutons d'appel et WhatsApp immédiatement accessibles.",
  },
  {
    category: 'technique',
    question: 'Pourrai-je modifier mon site ?',
    answer:
      "Oui. Selon votre formule et vos besoins, nous livrons un site facile à maintenir et nous assurons l'assistance à la prise en main dans la formule PREMIUM. Vous pouvez aussi nous confier les mises à jour courantes (tarifs, photos, horaires, actualités) via nos modalités de maintenance.",
  },
  {
    category: 'technique',
    question: 'Le référencement est-il inclus ?',
    answer:
      "Les bonnes pratiques techniques de référencement naturel (structure des titres, balises, vitesse, compatibilité mobile, indexation) sont intégrées dès la formule START, approfondies par page en BUSINESS avec Search Console, puis enrichies avec des données structurées en PREMIUM. Nous ne faisons jamais de promesses artificielles sur une position Google garantie, car le classement dépend aussi de la concurrence et de l'ancienneté du domaine.",
  },
  {
    category: 'technique',
    question: 'Proposez-vous la maintenance ?',
    answer:
      "Oui. Nous proposons un accompagnement après livraison pour garder votre site fiable, sécurisé et à jour : sauvegardes, vérifications techniques, modifications de contenus et support réactif selon des modalités définies clairement avant la mise en ligne.",
  },
  {
    category: 'propriete',
    question: 'Qui sera propriétaire du site ?',
    answer:
      "Vous. Dès le règlement complet de la prestation, le site réalisé pour votre entreprise, ses contenus validés, votre nom de domaine et vos comptes techniques restent sous votre contrôle et votre propriété.",
  },
  {
    category: 'tarifs',
    question: 'Comment se déroule le paiement ?',
    answer:
      "Après validation du devis et du périmètre exact de votre projet, un acompte déclenche le lancement de la conception, et le solde est réglé avant la mise en ligne définitive. Les modalités pratiques (Mobile Money, virement ou règlement convenu) vous sont confirmées par écrit dans la proposition commerciale.",
  },
];
