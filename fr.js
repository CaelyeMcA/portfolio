/* French overlay for Portfolio C. Loaded after data.js on fr.html only. */
(() => {
const D = window.CM;
Object.assign(D.ui, {
  loc: 'fr-FR', why: 'Pourquoi c’est important', result: 'Résultat', mostRel: 'Le plus pertinent ici', readOn: 'Lire sur yoshu.ai ↗', readDraft: 'Lire le brouillon →', next: 'Photo suivante ↻', enlarge: 'Agrandir',
  flipCap: 'Touchez pour retourner : avant et après', flipAria: 'Passer de l’ancien au nouveau site', oldSite: 'L’ancien site', newSite: 'Le nouveau site', before: 'Avant', after: 'Après',
  kImp: 'Impressions', kClk: 'Clics', kPosts: 'Posts (axe de droite)', chartCap: 'Portée mensuelle tirée de mon tableau de bord KPI, de novembre 2025 à avril 2026',
  chartAria: 'Impressions, clics et posts LinkedIn par mois, de novembre 2025 à avril 2026. Les impressions passent de 423 à un pic de 1 971 en mars.',
  nlCap: 'Recréée avec des chiffres fictifs pour protéger les données de l’entreprise'
});

const T = {
  deploy: { short: 'Déploiements clients dans 3 pays', title: 'Déployer l’IA dans des usines de cosmétiques en France, en Espagne et aux États-Unis', meta: 'Yoshu · Cheffe de projet · 2026',
    did: ['J’ai mené les déploiements de A à Z entre les dirigeants clients et notre équipe tech', 'Parmi nos clients : un leader mondial du parfum et de la beauté, déployé site par site', 'J’ai géré les contrats de la rédaction jusqu’au paiement'],
    result: 'J’ai rédigé le plan de projet pour les États-Unis. Il permettait d’étendre le déploiement à l’Angleterre.' },
  trackers: { short: 'Suivi de l’usage et du cycle de vie clients', title: 'Suivre l’usage et le cycle de vie des clients', meta: 'Yoshu · 2025-2026',
    did: ['J’ai créé l’outil de suivi du cycle de vie client, du contrat au paiement', 'J’ai créé un tableau de bord Excel des KPI d’usage pour chaque client', 'J’ai repéré une baisse d’usage chez un client. J’ai relancé ses équipes et transféré le projet vers une équipe qui en tirerait plus de valeur'],
    results: ['Un client sauvé du churn.', 'Un système d’alerte précoce sur le churn, utilisé par toute l’équipe.'] },
  iso: { short: 'ISO 27001 et SOC 2', title: 'Obtenir et garder les certifications ISO 27001 et SOC 2', meta: 'Yoshu · 2025-2026',
    did: ['J’ai fait le lien entre tous les services et notre prestataire de certification', 'J’ai rédigé et traduit la politique de confidentialité et les conditions d’utilisation', 'J’ai mené les revues de sécurité régulières et animé les réunions trimestrielles du conseil'],
    result: 'Yoshu a obtenu les deux. C’était une condition pour le contrat complet de notre plus gros client.' },
  finance: { short: 'Reporting investisseurs et paiements', title: 'Reporting investisseurs et paiements', meta: 'Yoshu · 2025-2026',
    did: ['Rapports financiers mensuels pour les investisseurs', 'Contrôle de chaque paiement fournisseur et de chaque salaire avec les factures', 'Facturation et suivi des paiements dans Pennylane'] },
  expo: { short: 'Deux salons professionnels', title: 'Deux salons professionnels préparés en peu de temps', meta: 'Yoshu · CFIA Rennes et GLOBAL INDUSTRIE · 2026',
    did: ['J’ai conçu et fait imprimer la brochure et les t-shirts de l’équipe', 'J’ai organisé le transport et coordonné les fournisseurs', 'J’ai réalisé la vidéo pour les écrans du stand'],
    results: ['Mon post récap de l’événement est devenu le meilleur post de l’année sur la page : 22,8 % d’engagement.', 'Avec les retours de chaque salon, j’ai créé un standard pour tous les futurs événements de l’entreprise.'],
    caps: ['Mon récap de GLOBAL INDUSTRIE, le meilleur post de l’année sur la page', 'Sur le stand au CFIA Rennes', 'Mes brochures (logos clients masqués)', 'La couverture de brochure que j’ai conçue'] },
  campus: { short: '33+ événements sur le campus', title: '33+ événements sur le campus', meta: 'UIC Housing, Chicago · Coordinatrice événements et partenariats · 2019-2022',
    did: ['J’ai géré la logistique, le budget, les fournisseurs et le jour J'],
    events: [['🏀 Tailgates les jours de match', 'Plus d’étudiants sont venus aux matchs et sont revenus.'], ['🇫🇷 Animation culturelle française', 'Un programme de recherche complet deux années de suite.'], ['🟢 Formation Green Dot', 'Des résidents formés à la prévention des violences.'], ['📸 Journée photo LinkedIn', 'Des photos de profil gratuites avec le Career Center.']] },
  liaison: { short: 'Partenariats avec les enseignants', title: 'Partenariats avec les enseignants et le personnel', meta: 'UIC Housing, Chicago · Coordinatrice événements et partenariats · 2019-2022',
    did: ['Interlocutrice des enseignants et du personnel pour UIC Housing', 'Partenariat avec Kathryn Engel, enseignante à UIC, sur des actions communes'] },
  trot: { short: 'La première Turkey Trot de Paris', title: 'La première Turkey Trot de Paris', meta: 'Événement local · Paris · 2026',
    did: ['Une course solidaire de Thanksgiving pour sa première édition'], caps: ['Logo de l’événement'] },
  linkedin: { short: 'Portée LinkedIn ×9', title: 'Marketing tech : LinkedIn pour l’entreprise et son CEO', meta: 'Yoshu · 2025-2026',
    did: ['J’ai géré LinkedIn pour la page de l’entreprise et le profil du CEO', 'J’ai relancé la page inactive de l’entreprise. J’ai construit la stratégie et écrit tous les posts', 'J’ai préparé des posts prêts à publier pour le CTO', 'J’ai suivi les KPI chaque semaine dans un tableau de bord que j’ai créé'],
    stats: [['Impressions\n645 → 5 853', '×9'], ['Clics\n26 → 474', '×18'], ['Engagements\n5 → 146', '×29'], ['Taux de clic\n4,0 % → 8,1 %', '×2']], statsNote: 'Page de l’entreprise : de nov. 2025 à avr. 2026, comparé aux six mois avant ma prise en main.',
    result: 'Portée multipliée par 9 et taux de clic doublé, de 4 % à 8,1 %, au-dessus de la moyenne B2B (3 à 5 %).',
    caps: ['Sur le profil du CEO : 50 réactions, 5 commentaires, 2 republications', 'Sur le profil du CEO : un post sur la culture d’équipe', 'Sur la page de l’entreprise : où Yoshu est présent'],
    months: ['nov.', 'déc.', 'janv.', 'févr.', 'mars', 'avr.'] },
  blogs: { short: '9 articles B2B, dont 3 publiés', title: 'Neuf articles B2B sur l’IA industrielle', meta: 'Yoshu · 2026 · Écrits par moi en anglais',
    did: ['Chaque article vise un acheteur précis et une étape du parcours d’achat', 'Sujets : industrie, pharma et durabilité'],
    result: 'Plus de visibilité pour l’entreprise, avec trois articles en ligne sur yoshu.ai.' },
  newsletter: { short: 'Newsletter investisseurs', title: 'La newsletter mensuelle des investisseurs', meta: 'Yoshu · 2025-2026',
    did: ['Je l’ai rédigée et envoyée chaque mois', 'J’ai préparé les chiffres clés à partir de nos données Excel'] },
  rebrand: { short: 'Nouveau site et calculateur de ROI', title: 'Un nouveau site web et un calculateur de ROI', meta: 'Yoshu · 2025',
    did: ['J’ai refait le site web pendant le changement d’identité de marque', 'J’ai créé le calculateur de ROI utilisé avec les clients et les investisseurs'], caps: ['Le calculateur de ROI'] },
  brandstorm: { short: 'L’Oréal Brandstorm', title: 'L’Oréal Brandstorm : Folix', meta: 'Équipe Menova · 2025',
    did: ['Pitch d’un concept durable de repousse des cheveux pour hommes', 'J’ai estimé la taille du marché et construit les projections de coûts, de prix et de marges', 'J’ai construit la stratégie marketing et le KPI de taux de réachat'],
    caps: ['L’équipe Menova à L’Oréal Brandstorm 2025', 'Taille du marché, coûts produit et marges', 'Croquis du produit et du packaging', 'Le concept Folix', 'Durabilité, inclusion et personnalisation par l’IA'] },
  lvmh: { short: 'Certificat Inside LVMH', title: 'Certificat Inside LVMH', meta: 'LVMH · décembre 2026',
    did: ['J’ai obtenu le certificat Inside LVMH : l’écosystème LVMH, les fondamentaux de l’industrie du luxe et ses grands enjeux', 'Spécialisations : Création & Branding, Opérations & Supply Chain'],
    caps: ['Certificat Inside LVMH, décembre 2026'] },
  luxury: { short: 'Vente d’abonnements haut de gamme', title: 'Vente d’abonnements haut de gamme', meta: 'LifeTime, Chicago · 2022',
    did: ['J’ai vendu des abonnements premium dans un club de sport de luxe', 'J’ai géré le pipeline dans le CRM', 'J’ai atteint mes objectifs quotidiens, hebdomadaires et mensuels'] },
  research: { short: 'Équipe de recherche de 12+ personnes', title: 'Diriger une équipe de recherche transatlantique', meta: 'UIC avec l’EPSS et l’IAE Gustave Eiffel (UPEC), Paris · 2021-2022',
    did: ['J’ai dirigé une équipe bilingue de plus de 12 personnes entre Chicago et Paris', 'Deux ans d’échange virtuel avec l’IAE Gustave Eiffel et l’EPSS, financé par la FACE Foundation avec le soutien de l’Ambassade de France', 'Nous avons présenté nos résultats lors d’un webinaire de Coventry University', 'J’ai reçu une bourse du Transatlantic Mobility Program'],
    result: 'Notre travail a été salué par l’ambassade des États-Unis à Paris et par L’Oréal.',
    caps: ['Notre groupe à l’Hôtel de Ville de Paris', 'Rencontre avec nos partenaires français à l’EPSS'] },
  thesis: { short: 'Mémoire : Decarbonizing at the Dock', title: 'Mémoire : Decarbonizing at the Dock', meta: 'Mémoire de MSc en anglais · Audencia · 2025 · avec Katia Irazoqui',
    why: 'De vrais échanges avec des professionnels du secteur. Une bonne compréhension des nouvelles technologies de l’énergie. Des recommandations claires.',
    did: ['J’ai recruté et interrogé 16 professionnels du maritime par téléphone, lors de salons et sur site', 'J’ai étudié le branchement électrique à quai, l’hydrogène, les batteries, le nucléaire et les énergies hybrides pour les ports', 'J’ai codé chaque entretien pour voir comment les ports perçoivent, préparent et mettent en œuvre la décarbonation'],
    results: ['La décarbonation des ports dépend autant du financement, de la confiance et de la coordination entre les acteurs que de la technologie.', 'Nous avons recommandé une feuille de route nationale commune, des solutions énergétiques hybrides et plus de programmes de formation.'],
    caps: ['Couverture de la soutenance'] },
  cna: { short: '6 ans dans la santé', title: 'Six ans dans la santé', meta: 'Aide-soignante certifiée (CNA) · Morris, Illinois · 2016-2022',
    why: 'Six ans dans un milieu réglementé, au contact des patients. Les protocoles, la documentation et le calme sous pression passent avant tout. Une expérience utile pour les équipes pharma, santé et sciences.',
    did: ['Soins aux patients pendant ma licence en sciences biologiques', 'En première ligne dans l’unité COVID pendant la pandémie'] },
  ispe: { short: 'Membre étudiante de l’ISPE', title: 'Membre étudiante de l’ISPE', meta: 'International Society for Pharmaceutical Engineering',
    why: 'Me tenir au courant des innovations du secteur.',
    did: ['Membre étudiante de l’ISPE, l’association professionnelle internationale de l’ingénierie et de la production pharmaceutiques'] }
};

const status = { 'Draft': 'Brouillon', 'Published · Mar 2026': 'Publié · mars 2026', 'Published · Feb 2026': 'Publié · févr. 2026' };

Object.entries(T).forEach(([id, t]) => {
  const it = D.items[id]; if (!it) return;
  ['short', 'title', 'meta', 'why', 'did', 'result', 'results', 'events', 'stats', 'statsNote'].forEach(k => { if (t[k] !== undefined) it[k] = t[k]; });
  if (t.caps && it.imgs) it.imgs = it.imgs.map((m, i) => [m[0], t.caps[i] || m[1]]);
  if (t.months && it.chart) it.chart = Object.assign({}, it.chart, { m: t.months });
  if (it.articles) it.articles = it.articles.map(a => [a[0], a[1], status[a[2]] || a[2], a[3]]);
});

const rt = { pm: 'Cheffe de projet', events: 'Responsable événements et partenariats', marketing: 'Responsable marketing' };
D.roles.forEach(r => { r.title = rt[r.id] || r.title; });
const st = { saas: 'Tech et SaaS', luxury: 'Luxe et beauté', sports: 'Sport', pharma: 'Pharma et santé', green: 'Durabilité' };
D.sectors.forEach(s => { s.title = st[s.id] || s.title; });

const hl = ['de portée LinkedIn en 6 mois', 'événements organisés', 'personnes dans l’équipe bilingue que j’ai dirigée', 'certifications d’entreprise obtenues (ISO et SOC 2)'];
D.highlights.forEach((h, i) => { h[0] = h[0].replace(/^(\d+)x$/, '×$1'); h[1] = hl[i] || h[1]; });

const tl = [['Aide-soignante (CNA)', 'Morris, Illinois'], ['Coordinatrice événements et partenariats', 'UIC, Chicago'], ['Licence en sciences biologiques', 'UIC, Chicago'], ['Vente d’abonnements', 'LifeTime, Chicago'], ['Assistante de langue anglaise', 'TAPIF, Rouen'], ['MSc International Management & Business', 'Audencia, Nantes · Major de promotion'], ['Cheffe de projet', 'Yoshu, Paris · Promue après mon stage de Chief of Staff'], ['Certificat Inside LVMH', 'LVMH · Création & Branding, Opérations & Supply Chain']];
D.timeline.forEach((r, i) => { if (tl[i]) { r[0] = tl[i][0]; r[1] = tl[i][1]; } });

const tk = ['Gestion de projet', 'Gestion des parties prenantes', 'Logistique événementielle', 'Tableaux de bord KPI', 'Coordination des fournisseurs', 'Reporting financier'];
D.toolkit.splice(0, D.toolkit.length, ...tk);

const sk = [['MOTORSPORT', 'SPORT AUTO'], ['CHEER CAPTAIN', 'CAPITAINE CHEER'], ['>DANCE<', '>DANSE<'], ['BOARDING PASS', 'CARTE D’EMBARQUEMENT'], ['>TRAVEL<', '>VOYAGE<'], ['SUSTAINABILITY', 'DURABILITÉ'], ['PHARMA &amp; SCIENCE', 'PHARMA ET SCIENCES'], ['PHARMA & SCIENCE', 'PHARMA ET SCIENCES']];
const sn = { 'Motorsport': 'Sport auto', 'D1 cheer captain': 'Capitaine de cheerleading en D1', 'Dance': 'Danse', 'Travel': 'Voyage', 'Sustainability': 'Durabilité', 'Pharma & science': 'Pharma et sciences', 'NYT Games': 'NYT Games', 'Podcasts': 'Podcasts' };
D.stickers.forEach(s => { sk.forEach(([a, b]) => { s[1] = s[1].split(a).join(b); }); s[0] = sn[s[0]] || s[0]; });
})();
