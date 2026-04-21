export const translations = {
  fr: {
    // Navigation
    nav: {
      home: 'Accueil',
      services: 'Services',
      blog: 'Blog',
      gallery: 'Galerie',
      contact: 'Contact',
      quote: 'Devis',
      language: 'Langue'
    },
    
    // Common
    common: {
      slogan: 'Plus qu\'un service, un engagement de sécurité'
    },
    
    // SEO
    seo: {
      home: {
        title: 'Kelev Security SARL - Solutions de Sécurité Professionnelles',
        description: 'Expert en sécurité pour entreprises et particuliers. Services de surveillance, protection et conseil.'
      },
      services: {
        title: 'Nos Services - Kelev Security SARL',
        description: 'Découvrez notre gamme complète de services de sécurité adaptés à vos besoins.'
      },
      blog: {
        title: 'Blog - Kelev Security SARL',
        description: 'Actualités, conseils et expertises en sécurité professionnelle.'
      },
      contact: {
        title: 'Contact - Kelev Security SARL',
        description: 'Contactez-nous pour un devis personnalisé ou toute question sur nos services.'
      },
      gallery: {
        title: 'Galerie - Kelev Security SARL',
        description: 'Découvrez nos missions de sécurité et opérations sur le terrain à travers notre galerie photo.'
      },
      thankYou: {
        title: 'Merci - Kelev Security SARL',
        description: 'Votre demande a été reçue. Nous vous contacterons rapidement.'
      },
      notFound: {
        title: 'Page Introuvable - Kelev Security SARL',
        description: 'La page que vous cherchez n\'existe pas.'
      }
    },
    
    // Home Page
    home: {
      hero: {
        title: 'Votre Sécurité, Notre Priorité',
        subtitle: 'Solutions de sécurité professionnelles pour protéger vos biens et vos proches',
        cta: 'Demander un devis',
        contact: 'Nous contacter'
      },
      values: {
        title: 'Nos Valeurs',
        items: [
          {
            title: 'Expertise',
            description: 'Plus de 15 ans d\'expérience dans le domaine de la sécurité'
          },
          {
            title: 'Fiabilité',
            description: 'Disponibilité 24/7 et intervention rapide garantie'
          },
          {
            title: 'Innovation',
            description: 'Technologies de pointe et solutions sur mesure'
          }
        ]
      },
      services: {
        title: 'Nos Services Clés',
        subtitle: 'Des solutions complètes pour tous vos besoins en sécurité',
        items: [
          {
            title: 'Sécurité Privée',
            description: 'Agents de sécurité formés pour vos événements et sites sensibles'
          },
          {
            title: 'Télésurveillance',
            description: 'Surveillance à distance 24/7 avec intervention immédiate'
          },
          {
            title: 'Conseil Sécurité',
            description: 'Audit et recommandations pour optimiser votre protection'
          }
        ],
        cta: 'Voir tous nos services'
      }
    },
    
    // Services Page
    services: {
      hero: {
        title: 'Nos Services',
        subtitle: 'Des solutions complètes adaptées à vos besoins spécifiques'
      },
      items: [
        {
          title: 'Sécurité Événementielle',
          description: 'Protection optimale pour vos événements privés et professionnels',
          features: ['Agents certifiés', 'Contrôle d\'accès', 'Gestion des foules', 'Intervention rapide']
        },
        {
          title: 'Sécurité Incendie',
          description: 'Prévention et protection contre les risques incendie',
          features: ['Détecteurs connectés', 'Extincteurs certifiés', 'Plans d\'évacuation', 'Formation du personnel']
        },
        {
          title: 'Vidéo Protection',
          description: 'Systèmes de surveillance haute définition et intelligents',
          features: ['Caméras HD', 'Analyse comportementale', 'Stockage sécurisé', 'Accès mobile']
        },
        {
          title: 'Garde du Corps',
          description: 'Protection rapprochée pour personnalités et VIPs',
          features: ['Agents d\'élite', 'Discrétion absolue', 'Formation continue', 'Véhicules blindés']
        },
        {
          title: 'Sécurité Industrielle',
          description: 'Protection des sites industriels et zones sensibles',
          features: ['Patrouilles régulières', 'Contrôle périmétrique', 'Alertes automatiques', 'Maintenance préventive']
        },
        {
          title: 'Conseil et Audit',
          description: 'Expertise pour évaluer et améliorer votre sécurité',
          features: ['Audit complet', 'Rapport détaillé', 'Recommandations', 'Suivi personnalisé']
        }
      ],
      cta: {
        title: 'Besoin d\'un conseil personnalisé ?',
        subtitle: 'Notre équipe d\'experts est à votre disposition pour évaluer vos besoins',
        button: 'Demander un devis'
      }
    },
    
    // Blog Page
    blog: {
      hero: {
        title: 'Blog Sécurité',
        subtitle: 'Actualités, conseils et expertises'
      },
      tabs: {
        articles: 'Articles',
        videos: 'Vidéos',
        photos: 'Photos'
      },
      readMore: 'Lire la suite',
      noContent: 'Aucun contenu disponible pour le moment.'
    },
    
    // Contact Page
    contact: {
      hero: {
        title: 'Contact & Devis',
        subtitle: 'Contactez-nous pour une évaluation personnalisée de vos besoins'
      },
      form: {
        title: 'Demande de Devis',
        fields: {
          name: 'Nom complet',
          company: 'Entreprise (optionnel)',
          email: 'Email',
          phone: 'Téléphone',
          service: 'Service intéressé',
          message: 'Message détaillé'
        },
        placeholders: {
          name: 'Votre nom complet',
          company: 'Nom de votre entreprise',
          email: 'votre@email.com',
          phone: '+33 6 12 34 56 78',
          service: 'Sélectionnez un service',
          message: 'Décrivez vos besoins en détail...'
        },
        options: {
          security: 'Sécurité Privée',
          monitoring: 'Télésurveillance',
          events: 'Sécurité Événementielle',
          consulting: 'Conseil Sécurité',
          other: 'Autre'
        },
        submit: 'Envoyer la demande',
        sending: 'Envoi en cours...',
        success: 'Message envoyé avec succès !',
        error: 'Erreur lors de l\'envoi. Veuillez réessayer.'
      },
      info: {
        title: 'Informations de Contact',
        address: 'Douala, Yassa, Cameroun',
        phone: '+237 655 070 707',
        email: 'contactkelev-security@protonmail.com',
        hours: 'Lundi - Vendredi: 8h-18h, Samedi: 9h-12h'
      }
    },
    
    // About Page
    about: {
      hero: {
        title: 'À Propos de KSS',
        subtitle: 'Découvrez l\'histoire et les valeurs qui font de Kelev Security Services votre partenaire de confiance'
      },
      story: {
        title: 'Notre Histoire',
        content1: 'Fondée à Douala, KSS (Kelev Security Services) est née de la conviction que la sécurité professionnelle doit être accessible à tous. Notre équipe d\'experts met son savoir-faire au service de la protection des personnes et des biens.',
        content2: 'Au fil des années, nous avons développé une expertise reconnue dans la surveillance, la protection rapprochée et le conseil en sécurité. Notre engagement pour l\'excellence nous a permis de devenir un acteur référence au Cameroun.',
        content3: 'Aujourd\'hui, KSS continue d\'innover pour offrir des solutions de sécurité adaptées aux enjeux modernes, tout en conservant les valeurs d\'intégrité et de professionnalisme qui nous définissent.'
      },
      values: {
        title: 'Nos Valeurs',
        subtitle: 'Les principes qui guident notre action au quotidien',
        items: [
          {
            title: 'Professionnalisme',
            description: 'Un engagement sans compromis pour l\'excellence et la rigueur dans toutes nos interventions'
          },
          {
            title: 'Intégrité',
            description: 'La transparence et l\'honnêteté comme fondements de notre relation avec nos clients'
          },
          {
            title: 'Innovation',
            description: 'Une veille constante pour intégrer les meilleures technologies et pratiques de sécurité'
          }
        ]
      },
      team: {
        title: 'Notre Équipe',
        subtitle: 'Des professionnels dévoués à votre sécurité',
        members: [
          {
            name: 'Directeur Général',
            position: 'Leadership & Stratégie',
            description: 'Plus de 15 ans d\'expérience dans le secteur de la sécurité internationale'
          },
          {
            name: 'Responsable Opérations',
            position: 'Gestion des Missions',
            description: 'Expert en planification et coordination des opérations de sécurité'
          },
          {
            name: 'Chef de Projet',
            position: 'Solutions Client',
            description: 'Spécialiste dans l\'élaboration de solutions sur mesure pour nos clients'
          }
        ]
      },
      cta: {
        title: 'Prêt à Collaborer avec KSS ?',
        subtitle: 'Contactez-nous dès aujourd\'hui pour discuter de vos besoins en sécurité',
        contact: 'Nous Contacter',
        services: 'Nos Services'
      },
      experience: {
        title: 'Notre Expérience',
        subtitle: 'Acteur de référence en sécurité privée à haute valeur stratégique',
        intro: 'KELEV SECURITY SARL se positionne comme un acteur de référence en matière de sécurité privée à haute valeur stratégique, en intervenant dans des environnements sensibles aux côtés d\'institutions nationales et d\'événements d\'envergure internationale.',
        excellence: 'Forte d\'une culture d\'excellence opérationnelle, de discrétion absolue et d\'une parfaite maîtrise des dispositifs complexes, notre société a eu l\'honneur de contribuer à la sécurisation de missions à forts enjeux.',
        missions: {
          title: 'Missions d\'envergure',
          may20: 'Les célébrations officielles de la Fête Nationale du 20 mai, en coordination avec la Police Nationale, la Gendarmerie Nationale et les Forces Armées',
          diplomatic: 'Des dispositifs de sécurité au sein de représentations diplomatiques, répondant aux standards élevés de sûreté et de confidentialité',
          events: 'Des événements institutionnels et économiques majeurs tels que PROMOTE et Yaoundé en Fête (YAFE)',
          can: 'La Coupe d\'Afrique des Nations (CAN) organisée au Cameroun, mobilisant des dispositifs sécuritaires de niveau international'
        },
        deployment: 'Dans ces contextes exigeants, KELEV SECURITY SARL déploie des solutions intégrées, alliant ressources humaines hautement qualifiées et capacités cynophiles spécialisées, afin d\'assurer des missions de prévention, de détection, de contrôle et de sécurisation globale.',
        synergy: 'Notre capacité à évoluer en parfaite synergie avec les forces étatiques et les organisations internationales témoigne de notre professionnalisme, de notre fiabilité et de notre engagement envers les standards les plus élevés du secteur.',
        conclusion: 'KELEV SECURITY SARL s\'impose ainsi comme un partenaire stratégique de premier plan pour les opérations de sécurité nécessitant rigueur, expertise et excellence. Choisir KELEV SECURITY, c\'est faire le choix d\'un partenaire expérimenté, engagé et orienté résultats.'
      }
    },
    
    // Gallery Page
    gallery: {
      title: 'Notre Galerie',
      subtitle: 'Découvrez nos missions et opérations de sécurité sur le terrain',
      image: 'Opération de sécurité',
      cta: {
        text: 'Ces photos illustrent notre expertise et notre engagement sur le terrain. Contactez-nous pour en savoir plus sur nos services.',
        button: 'Nous Contacter'
      }
    },
    
    // Thank You Page
    thankYou: {
      title: 'Merci pour votre confiance !',
      message: 'Votre demande a été reçue avec succès. Notre équipe vous contactera dans les plus brefs délais.',
      backToHome: 'Retour à l\'accueil',
      viewServices: 'Voir nos services'
    },
    
    // 404 Page
    notFound: {
      title: 'Page Introuvable',
      message: 'La page que vous recherchez n\'existe pas ou a été déplacée.',
      backToHome: 'Retour à l\'accueil',
      contact: 'Nous contacter'
    },
    
    // Common
    common: {
      loading: 'Chargement...',
      error: 'Une erreur est survenue',
      required: 'Ce champ est requis',
      invalidEmail: 'Veuillez entrer une adresse email valide',
      invalidPhone: 'Veuillez entrer un numéro de téléphone valide',
      messageTooShort: 'Le message doit contenir au moins 10 caractères',
      close: 'Fermer',
      menu: 'Menu',
      back: 'Retour'
    },
    
    // Legal Page
    legal: {
      title: 'Mentions Légales',
      subtitle: 'Informations légales de Kelev Security SARL',
      company: {
        title: 'Informations sur l\'entreprise',
        name: 'Nom de l\'entreprise',
        address: 'Adresse',
        email: 'Email',
        phone: 'Téléphone'
      },
      hosting: {
        title: 'Hébergement',
        content: 'Ce site est hébergé par un prestataire professionnel au Cameroun.'
      },
      intellectual: {
        title: 'Propriété intellectuelle',
        content: 'L\'ensemble de ce site relève de la législation française et internationale sur le droit d\'auteur et la propriété intellectuelle.'
      },
      limitation: {
        title: 'Limitation de responsabilité',
        content: 'KSS ne pourra être tenue pour responsable des dommages directs ou indirects pouvant résulter de l\'utilisation de ce site.'
      },
      law: {
        title: 'Droit applicable',
        content: 'Le présent site est soumis au droit camerounais. En cas de litige, les tribunaux camerounais seront seuls compétents.'
      },
      contact: {
        title: 'Contact',
        content: 'Pour toute question concernant ces mentions légales, vous pouvez nous contacter via notre formulaire de contact.',
        button: 'Nous contacter'
      },
      back: 'Retour à l\'accueil'
    },
    
    // Privacy Page
    privacy: {
      title: 'Politique de Confidentialité',
      subtitle: 'Comment nous protégeons vos données personnelles',
      introduction: {
        title: 'Introduction',
        content: 'Chez Kelev Security SARL, nous nous engageons à protéger et respecter votre vie privée. Cette politique explique comment nous collectons, utilisons et protégeons vos données personnelles.'
      },
      data: {
        title: 'Données collectées',
        content: 'Nous collectons les informations suivantes lorsque vous nous contactez :',
        items: {
          name: 'Nom et prénom',
          email: 'Adresse email',
          phone: 'Numéro de téléphone',
          company: 'Nom de l\'entreprise (si applicable)',
          message: 'Contenu du message'
        }
      },
      purpose: {
        title: 'Finalité de la collecte',
        content: 'Vos données sont collectées pour les finalités suivantes :',
        items: {
          contact: 'Répondre à vos demandes et questions',
          quotes: 'Préparer des devis personnalisés',
          services: 'Vous informer sur nos services',
          newsletter: 'Vous envoyer des informations pertinentes (avec votre consentement)'
        }
      },
      retention: {
        title: 'Durée de conservation',
        content: 'Vos données sont conservées le temps nécessaire au traitement de votre demande et pendant la durée de notre relation commerciale, sauf obligation légale contraire.'
      },
      rights: {
        title: 'Vos droits',
        content: 'Conformément à la législation, vous disposez des droits suivants :',
        items: {
          access: 'Accéder à vos données',
          rectify: 'Rectifier vos données inexactes',
          delete: 'Demander la suppression de vos données',
          portability: 'Porter vos données vers un autre prestataire'
        }
      },
      security: {
        title: 'Sécurité des données',
        content: 'Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre l\'accès non autorisé, la modification, la divulgation ou la destruction.'
      },
      cookies: {
        title: 'Cookies',
        content: 'Notre site n\'utilise pas de cookies pour le suivi personnel. Seuls les cookies techniques nécessaires au fonctionnement du site peuvent être utilisés.'
      },
      contact: {
        title: 'Contact pour la confidentialité',
        content: 'Pour toute question concernant cette politique de confidentialité ou l\'exercice de vos droits, contactez-nous.',
        button: 'Nous contacter'
      },
      back: 'Retour à l\'accueil'
    },
    
    // Terms Page
    terms: {
      title: 'Conditions Générales d\'Utilisation',
      subtitle: 'Les règles régissant l\'utilisation de nos services',
      acceptance: {
        title: 'Acceptation des conditions',
        content: 'L\'utilisation des services de Kelev Security SARL implique l\'acceptation pleine et entière des présentes conditions générales d\'utilisation.'
      },
      services: {
        title: 'Services proposés',
        content: 'KSS propose les services de sécurité suivants :',
        items: {
          security: 'Services de sécurité et surveillance',
          monitoring: 'Télésurveillance et monitoring',
          consulting: 'Conseil en sécurité',
          events: 'Sécurité événementielle'
        }
      },
      obligations: {
        title: 'Obligations des parties',
        client: {
          title: 'Obligations du client',
          items: {
            information: 'Fournir des informations exactes et complètes',
            payment: 'Payer les services conformément aux conditions convenues',
            cooperation: 'Coopérer avec les équipes de sécurité'
          }
        },
        provider: {
          title: 'Obligations du prestataire',
          items: {
            professionalism: 'Assurer des services professionnels et conformes',
            equipment: 'Fournir le matériel et équipements nécessaires',
            confidentiality: 'Respecter la confidentialité des informations du client'
          }
        }
      },
      pricing: {
        title: 'Tarification',
        content: 'Les prix des services sont définis dans les devis personnalisés et sont exprimés en FCFA ou Euros selon la localisation du client.'
      },
      payment: {
        title: 'Modalités de paiement',
        content: 'Le paiement s\'effectue selon les modalités définies dans le contrat : acompte à la signature et solde à la fin de mission.'
      },
      cancellation: {
        title: 'Annulation',
        content: 'Toute annulation doit être notifiée par écrit avec un préavis de 48h pour les missions ponctuelles et 7 jours pour les contrats de longue durée.'
      },
      liability: {
        title: 'Responsabilité',
        content: 'KSS n\'est responsable que des dommages directement liés à l\'exécution des prestations de sécurité et exclut toute responsabilité pour les dommages indirects.'
      },
      confidentiality: {
        title: 'Confidentialité',
        content: 'Les deux parties s\'engagent à maintenir la confidentialité de toutes les informations échangées dans le cadre des prestations.'
      },
      modification: {
        title: 'Modification des conditions',
        content: 'KSS se réserve le droit de modifier ces conditions générales d\'utilisation. Les modifications seront notifiées aux clients.'
      },
      contact: {
        title: 'Contact',
        content: 'Pour toute question concernant ces conditions générales, contactez notre service client.',
        button: 'Nous contacter'
      },
      back: 'Retour à l\'accueil'
    },
  },
  
  en: {
    // Navigation
    nav: {
      home: 'Home',
      services: 'Services',
      blog: 'Blog',
      gallery: 'Gallery',
      contact: 'Contact',
      quote: 'Get a Quote',
      language: 'Language'
    },
    
    // Common
    common: {
      slogan: 'More than a service, a security commitment'
    },
    
    // SEO
    seo: {
      home: {
        title: 'Kelev Security SARL - Professional Security Solutions',
        description: 'Security experts for businesses and individuals. Surveillance, protection and consulting services.'
      },
      services: {
        title: 'Our Services - Kelev Security SARL',
        description: 'Discover our complete range of security services tailored to your needs.'
      },
      blog: {
        title: 'Blog - Kelev Security SARL',
        description: 'News, advice and expertise in professional security.'
      },
      contact: {
        title: 'Contact - Kelev Security SARL',
        description: 'Contact us for a personalized quote or any questions about our services.'
      },
      gallery: {
        title: 'Gallery - Kelev Security SARL',
        description: 'Discover our security missions and field operations through our photo gallery.'
      },
      legal: {
        title: 'Legal Notice - Kelev Security SARL',
        description: 'Legal information and notices for Kelev Security SARL services.'
      },
      privacy: {
        title: 'Privacy Policy - Kelev Security SARL',
        description: 'How we collect, use and protect your personal data.'
      },
      terms: {
        title: 'Terms of Service - Kelev Security SARL',
        description: 'Terms and conditions governing the use of our security services.'
      },
      thankYou: {
        title: 'Thank You - Kelev Security SARL',
        description: 'Your request has been received. We will contact you shortly.'
      },
      notFound: {
        title: 'Page Not Found - Kelev Security SARL',
        description: 'The page you are looking for does not exist.'
      }
    },
    
    // Home Page
    home: {
      hero: {
        title: 'Your Security, Our Priority',
        subtitle: 'Professional security solutions to protect your assets and loved ones',
        cta: 'Get a Quote',
        contact: 'Contact Us'
      },
      values: {
        title: 'Our Values',
        items: [
          {
            title: 'Expertise',
            description: 'Over 15 years of experience in the security field'
          },
          {
            title: 'Reliability',
            description: '24/7 availability and guaranteed rapid response'
          },
          {
            title: 'Innovation',
            description: 'Cutting-edge technology and customized solutions'
          }
        ]
      },
      services: {
        title: 'Our Key Services',
        subtitle: 'Complete solutions for all your security needs',
        items: [
          {
            title: 'Private Security',
            description: 'Trained security agents for your events and sensitive sites'
          },
          {
            title: 'Remote Monitoring',
            description: '24/7 remote surveillance with immediate intervention'
          },
          {
            title: 'Security Consulting',
            description: 'Audit and recommendations to optimize your protection'
          }
        ],
        cta: 'See All Our Services'
      }
    },
    
    // Services Page
    services: {
      hero: {
        title: 'Our Services',
        subtitle: 'Complete solutions tailored to your specific needs'
      },
      items: [
        {
          title: 'Event Security',
          description: 'Optimal protection for your private and professional events',
          features: ['Certified agents', 'Access control', 'Crowd management', 'Rapid response']
        },
        {
          title: 'Fire Safety',
          description: 'Fire risk prevention and protection',
          features: ['Connected detectors', 'Certified extinguishers', 'Evacuation plans', 'Staff training']
        },
        {
          title: 'Video Surveillance',
          description: 'High-definition and intelligent surveillance systems',
          features: ['HD cameras', 'Behavioral analysis', 'Secure storage', 'Mobile access']
        },
        {
          title: 'Bodyguard Services',
          description: 'Close protection for personalities and VIPs',
          features: ['Elite agents', 'Absolute discretion', 'Continuous training', 'Armored vehicles']
        },
        {
          title: 'Industrial Security',
          description: 'Protection of industrial sites and sensitive areas',
          features: ['Regular patrols', 'Perimeter control', 'Automatic alerts', 'Preventive maintenance']
        },
        {
          title: 'Consulting & Audit',
          description: 'Expertise to assess and improve your security',
          features: ['Complete audit', 'Detailed report', 'Recommendations', 'Personalized follow-up']
        }
      ],
      cta: {
        title: 'Need personalized advice?',
        subtitle: 'Our team of experts is available to assess your needs',
        button: 'Get a Quote'
      }
    },
    
    // Blog Page
    blog: {
      hero: {
        title: 'Security Blog',
        subtitle: 'News, advice and expertise'
      },
      tabs: {
        articles: 'Articles',
        videos: 'Videos',
        photos: 'Photos'
      },
      readMore: 'Read More',
      noContent: 'No content available at the moment.'
    },
    
    // Contact Page
    contact: {
      hero: {
        title: 'Contact & Quote',
        subtitle: 'Contact us for a personalized assessment of your needs'
      },
      form: {
        title: 'Quote Request',
        fields: {
          name: 'Full Name',
          company: 'Company (optional)',
          email: 'Email',
          phone: 'Phone',
          service: 'Interested Service',
          message: 'Detailed Message'
        },
        placeholders: {
          name: 'Your full name',
          company: 'Your company name',
          email: 'your@email.com',
          phone: '+1 234 567 8900',
          service: 'Select a service',
          message: 'Describe your needs in detail...'
        },
        options: {
          security: 'Private Security',
          monitoring: 'Remote Monitoring',
          events: 'Event Security',
          consulting: 'Security Consulting',
          other: 'Other'
        },
        submit: 'Send Request',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Error sending. Please try again.'
      },
      info: {
        title: 'Contact Information',
        address: 'Douala, Yassa, Cameroon',
        phone: '+237 655 070 707',
        email: 'contactkelev-security@protonmail.com',
        hours: 'Monday - Friday: 8am-6pm, Saturday: 9am-12pm'
      }
    },
    
    // About Page
    about: {
      hero: {
        title: 'About KSS',
        subtitle: 'Discover the history and values that make Kelev Security Services your trusted partner'
      },
      story: {
        title: 'Our Story',
        content1: 'Founded in Douala, KSS (Kelev Security Services) was born from the conviction that professional security should be accessible to all. Our team of experts puts their expertise at the service of protecting people and property.',
        content2: 'Over the years, we have developed recognized expertise in surveillance, close protection and security consulting. Our commitment to excellence has allowed us to become a reference player in Cameroon.',
        content3: 'Today, KSS continues to innovate to offer security solutions adapted to modern challenges, while maintaining the values of integrity and professionalism that define us.'
      },
      values: {
        title: 'Our Values',
        subtitle: 'The principles that guide our daily actions',
        items: [
          {
            title: 'Professionalism',
            description: 'An uncompromising commitment to excellence and rigor in all our interventions'
          },
          {
            title: 'Integrity',
            description: 'Transparency and honesty as foundations of our relationship with our clients'
          },
          {
            title: 'Innovation',
            description: 'Constant monitoring to integrate the best security technologies and practices'
          }
        ]
      },
      team: {
        title: 'Our Team',
        subtitle: 'Professionals dedicated to your security',
        members: [
          {
            name: 'General Manager',
            position: 'Leadership & Strategy',
            description: 'Over 15 years of experience in the international security sector'
          },
          {
            name: 'Operations Manager',
            position: 'Mission Management',
            description: 'Expert in planning and coordinating security operations'
          },
          {
            name: 'Project Manager',
            position: 'Client Solutions',
            description: 'Specialist in developing customized solutions for our clients'
          }
        ]
      },
      cta: {
        title: 'Ready to Collaborate with KSS?',
        subtitle: 'Contact us today to discuss your security needs',
        contact: 'Contact Us',
        services: 'Our Services'
      },
      experience: {
        title: 'Our Experience',
        subtitle: 'A leading player in high-value strategic private security',
        intro: 'KELEV SECURITY SARL positions itself as a leading player in high-value strategic private security, operating in sensitive environments alongside national institutions and international-scale events.',
        excellence: 'With a culture of operational excellence, absolute discretion and perfect mastery of complex systems, our company has had the honor of contributing to the security of high-stakes missions.',
        missions: {
          title: 'Major Missions',
          may20: 'Official celebrations of the National Day on May 20, in coordination with the National Police, National Gendarmerie and Armed Forces',
          diplomatic: 'Security systems within diplomatic representations, meeting high standards of safety and confidentiality',
          events: 'Major institutional and economic events such as PROMOTE and Yaoundé en Fête (YAFE)',
          can: 'The African Cup of Nations (CAN) organized in Cameroon, mobilizing international-level security systems'
        },
        deployment: 'In these demanding contexts, KELEV SECURITY SARL deploys integrated solutions, combining highly qualified human resources and specialized canine capabilities to ensure prevention, detection, control and overall security missions.',
        synergy: 'Our ability to operate in perfect synergy with state forces and international organizations demonstrates our professionalism, reliability and commitment to the highest standards in the sector.',
        conclusion: 'KELEV SECURITY SARL thus establishes itself as a leading strategic partner for security operations requiring rigor, expertise and excellence. Choosing KELEV SECURITY means choosing an experienced, committed and results-oriented partner.'
      }
    },
    
    // Gallery Page
    gallery: {
      title: 'Our Gallery',
      subtitle: 'Discover our security missions and field operations',
      image: 'Security Operation',
      cta: {
        text: 'These photos illustrate our expertise and commitment in the field. Contact us to learn more about our services.',
        button: 'Contact Us'
      }
    },
    
    // Thank You Page
    thankYou: {
      title: 'Thank You for Your Trust!',
      message: 'Your request has been successfully received. Our team will contact you shortly.',
      backToHome: 'Back to Home',
      viewServices: 'View Our Services'
    },
    
    // 404 Page
    notFound: {
      title: 'Page Not Found',
      message: 'The page you are looking for does not exist or has been moved.',
      backToHome: 'Back to Home',
      contact: 'Contact Us'
    },
    
    // Common
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      required: 'This field is required',
      invalidEmail: 'Please enter a valid email address',
      invalidPhone: 'Please enter a valid phone number',
      messageTooShort: 'Message must be at least 10 characters',
      close: 'Close',
      menu: 'Menu',
      back: 'Back'
    },
    
    // Legal Page
    legal: {
      title: 'Legal Notice',
      subtitle: 'Legal information for Kelev Security SARL',
      company: {
        title: 'Company Information',
        name: 'Company Name',
        address: 'Address',
        email: 'Email',
        phone: 'Phone'
      },
      hosting: {
        title: 'Hosting',
        content: 'This website is hosted by a professional provider in Cameroon.'
      },
      intellectual: {
        title: 'Intellectual Property',
        content: 'The entire content of this site is subject to Cameroonian and international copyright and intellectual property law.'
      },
      limitation: {
        title: 'Limitation of Liability',
        content: 'KSS cannot be held responsible for direct or indirect damages that may result from the use of this site.'
      },
      law: {
        title: 'Applicable Law',
        content: 'This site is subject to Cameroonian law. In case of dispute, only Cameroonian courts will have jurisdiction.'
      },
      contact: {
        title: 'Contact',
        content: 'For any questions regarding these legal notices, you can contact us through our contact form.',
        button: 'Contact Us'
      },
      back: 'Back to Home'
    },
    
    // Privacy Page
    privacy: {
      title: 'Privacy Policy',
      subtitle: 'How we protect your personal data',
      introduction: {
        title: 'Introduction',
        content: 'At Kelev Security SARL, we are committed to protecting and respecting your privacy. This policy explains how we collect, use and protect your personal data.'
      },
      data: {
        title: 'Collected Data',
        content: 'We collect the following information when you contact us:',
        items: {
          name: 'First and last name',
          email: 'Email address',
          phone: 'Phone number',
          company: 'Company name (if applicable)',
          message: 'Message content'
        }
      },
      purpose: {
        title: 'Purpose of Collection',
        content: 'Your data is collected for the following purposes:',
        items: {
          contact: 'Respond to your requests and questions',
          quotes: 'Prepare personalized quotes',
          services: 'Inform you about our services',
          newsletter: 'Send you relevant information (with your consent)'
        }
      },
      retention: {
        title: 'Retention Period',
        content: 'Your data is kept for the time necessary to process your request and during our business relationship, unless legally required otherwise.'
      },
      rights: {
        title: 'Your Rights',
        content: 'In accordance with legislation, you have the following rights:',
        items: {
          access: 'Access your data',
          rectify: 'Rectify your inaccurate data',
          delete: 'Request deletion of your data',
          portability: 'Transfer your data to another provider'
        }
      },
      security: {
        title: 'Data Security',
        content: 'We implement appropriate technical and organizational measures to protect your data against unauthorized access, modification, disclosure or destruction.'
      },
      cookies: {
        title: 'Cookies',
        content: 'Our site does not use cookies for personal tracking. Only technical cookies necessary for the site operation may be used.'
      },
      contact: {
        title: 'Privacy Contact',
        content: 'For any questions regarding this privacy policy or the exercise of your rights, contact us.',
        button: 'Contact Us'
      },
      back: 'Back to Home'
    },
    
    // Terms Page
    terms: {
      title: 'Terms of Service',
      subtitle: 'Rules governing the use of our services',
      acceptance: {
        title: 'Acceptance of Terms',
        content: 'The use of Kelev Security SARL services implies full and complete acceptance of these terms of service.'
      },
      services: {
        title: 'Services Offered',
        content: 'KSS offers the following security services:',
        items: {
          security: 'Security and surveillance services',
          monitoring: 'Remote surveillance and monitoring',
          consulting: 'Security consulting',
          events: 'Event security'
        }
      },
      obligations: {
        title: 'Party Obligations',
        client: {
          title: 'Client Obligations',
          items: {
            information: 'Provide accurate and complete information',
            payment: 'Pay for services according to agreed terms',
            cooperation: 'Cooperate with security teams'
          }
        },
        provider: {
          title: 'Provider Obligations',
          items: {
            professionalism: 'Ensure professional and compliant services',
            equipment: 'Provide necessary equipment and gear',
            confidentiality: 'Respect confidentiality of client information'
          }
        }
      },
      pricing: {
        title: 'Pricing',
        content: 'Service prices are defined in personalized quotes and are expressed in FCFA or Euros depending on client location.'
      },
      payment: {
        title: 'Payment Terms',
        content: 'Payment is made according to the terms defined in the contract: deposit upon signature and balance at mission completion.'
      },
      cancellation: {
        title: 'Cancellation',
        content: 'Any cancellation must be notified in writing with 48 hours notice for one-time missions and 7 days for long-term contracts.'
      },
      liability: {
        title: 'Liability',
        content: 'KSS is only responsible for damages directly related to the execution of security services and excludes any liability for indirect damages.'
      },
      confidentiality: {
        title: 'Confidentiality',
        content: 'Both parties undertake to maintain confidentiality of all information exchanged in the context of services.'
      },
      modification: {
        title: 'Modification of Terms',
        content: 'KSS reserves the right to modify these terms of service. Modifications will be notified to clients.'
      },
      contact: {
        title: 'Contact',
        content: 'For any questions regarding these terms of service, contact our customer service.',
        button: 'Contact Us'
      },
      back: 'Back to Home'
    }
  }
};
