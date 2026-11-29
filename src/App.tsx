'use client';

import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Camera,
  Check,
  ChevronDown,
  Globe2,
  Home,
  Instagram,
  KeyRound,
  Layers3,
  Menu,
  MessageCircle,
  Play,
  Send,
  Sparkles,
  X,
} from 'lucide-react';

const whatsappUrl = 'https://wa.me/250798427718';

const photos = {
  hero: 'https://images.pexels.com/photos/34916291/pexels-photo-34916291.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  room: 'https://images.pexels.com/photos/39836703/pexels-photo-39836703.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  city: 'https://images.pexels.com/photos/39128396/pexels-photo-39128396.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

type Language = 'en' | 'rw' | 'fr';

type PageCopy = {
  language: string; whatWeDo: string; approach: string; faqNav: string; start: string; whatsapp: string;
  heroKicker: string; heroTitle: string; heroAccent: string; heroText: string; tellUs: string; howWeWork: string; proof: string;
  cardKicker: string; cardTitle: string; cardAccent: string; stamp: string; propertyKicker: string; propertyTitle: string; propertyAccent: string;
  whyKicker: string; whyTitle: string; whyAccent: string; whyText: string; explore: string;
  servicesKicker: string; servicesTitle: string; servicesAccent: string; servicesText: string;
  differenceKicker: string; differenceTitle: string; differenceAccent: string; differenceText: string; featureOne: string; featureTwo: string; featureThree: string; work: string;
  connected: string; flexible: string; digital: string; quote: string;
  cityKicker: string; cityTitle: string; cityAccent: string; cityText: string;
  faqKicker: string; faqTitle: string; faqAccent: string;
  contactKicker: string; contactTitle: string; contactAccent: string; contactText: string; send: string;
  name: string; role: string; roleOptions: string[]; select: string; email: string; space: string; spacePlaceholder: string; successTitle: string; successText: string; another: string; footerWhatsapp: string; footerMessage: string; footerMeta: string;
};

const translations: Record<Language, PageCopy> = {
  en: { language: 'Language', whatWeDo: 'What we do', approach: 'Our approach', faqNav: 'FAQs', start: 'Start a conversation', whatsapp: 'WhatsApp us', heroKicker: 'REMOTE HOSPITALITY PARTNERS', heroTitle: 'Stay ahead.', heroAccent: 'Stay urban.', heroText: 'We help landlords, tenants, hotels and restaurants make the most of their spaces — with smarter tools, stronger stories and a human hand behind every stay.', tellUs: 'Tell us about your space', howWeWork: 'How we work', proof: "Connecting Rwanda's spaces to the world", cardKicker: 'THE URBAN STAYS WAY', cardTitle: 'One partner.', cardAccent: 'Many possibilities.', stamp: 'REMOTE WORKSHOP', propertyKicker: 'PROPERTY STORIES', propertyTitle: 'Spaces people', propertyAccent: 'want to return to.', whyKicker: '01 / WHY URBAN STAYS', whyTitle: 'Your property has a story.', whyAccent: 'We help it travel.', whyText: 'Hospitality is more than a listing. It is the feeling someone gets when they discover a place, book it, arrive and tell a friend.', explore: 'Explore our services', servicesKicker: 'WHAT WE DO', servicesTitle: 'Built for better', servicesAccent: 'stays.', servicesText: 'From land and property connections to finding a home, booking a stay or filling every room, we help you find the right place and the right next step at the right price.', differenceKicker: '02 / THE DIFFERENCE', differenceTitle: 'Connection is', differenceAccent: 'our craft.', differenceText: 'Urban Stays exists to make the distance between a great space and a great stay feel smaller.', featureOne: 'Remote-first, always close when you need us.', featureTwo: 'Tools that keep every booking in sync.', featureThree: 'Flexible support built around your reality.', work: 'Work with us', connected: 'Connected calendar', flexible: 'Flexible possibilities', digital: 'Digital presence', quote: 'The best stays begin long before check-in.', cityKicker: '03 / ROOTED IN RWANDA', cityTitle: 'Local perspective.', cityAccent: 'Wider reach.', cityText: 'We are based in Rwanda and work remotely, bringing a grounded understanding of the place to a connected world.', faqKicker: '04 / GOOD TO KNOW', faqTitle: 'Questions,', faqAccent: 'answered.', contactKicker: "LET'S CONNECT", contactTitle: 'Have a space', contactAccent: 'in mind?', contactText: 'Whether you are looking to buy land, rent a house, find a family stay, fill a hotel, promote a lodge or coordinate a restaurant space, tell us where you are starting from. We will meet you there.', send: 'Send enquiry', name: 'Your name', role: 'I am a...', roleOptions: ['Landlord', 'Tenant', 'Looking for a house', 'Buying or selling land/property', 'Hotel, lodge or restaurant', 'Other'], select: 'Select one', email: 'Email address', space: 'Tell us a little about your space', spacePlaceholder: 'What are you looking to make possible?', successTitle: 'Message received.', successText: 'Thank you for reaching out. We will be in touch soon to learn more about your space.', another: 'Send another message', footerWhatsapp: 'Message us on WhatsApp', footerMessage: 'Making space for better stays.', footerMeta: 'Remote workshop, Rwanda' },
  rw: { language: 'Ururimi', whatWeDo: 'Ibyo dukora', approach: 'Uburyo dukora', faqNav: 'Ibibazo', start: 'Tuganire', whatsapp: 'Twandikire kuri WhatsApp', heroKicker: 'ABAFATANYABIKORWA MU MITURIRE', heroTitle: 'Tera imbere.', heroAccent: 'Baho mu mujyi.', heroText: 'Dufasha ba nyir’amazu, abakodesha, amahoteli n’amarestora gukoresha neza ibyabo — dukoresheje ikoranabuhanga, inkuru nziza n’ubufasha bwa hafi.', tellUs: 'Tubwire ibyo ufite', howWeWork: 'Uburyo dukora', proof: 'Duhuza ibyiza byo mu Rwanda n’isi', cardKicker: 'UBURYO URBAN STAYS IKORA', cardTitle: 'Umufatanyabikorwa umwe.', cardAccent: 'Amahirwe menshi.', stamp: 'AHACU DUKORERA HATARI KU biro', propertyKicker: 'INKURU Z’IMITUNGO', propertyTitle: 'Ahantu abantu', propertyAccent: 'bashaka kugarukamo.', whyKicker: '01 / IMPAMVU URBAN STAYS', whyTitle: 'Umutungo wawe ufite inkuru.', whyAccent: 'Tuyigeza kure.', whyText: 'Kwakira abantu birenze gutangaza inzu. Ni ibyishimo umuntu agira iyo abonye ahantu, agafata icyumba, akahagera kandi akabibwira inshuti.', explore: 'Reba serivisi zacu', servicesKicker: 'IBYO DUKORA', servicesTitle: 'Serivisi zo', servicesAccent: 'kubaho neza.', servicesText: 'Kuva ku butaka n’amazu kugeza ku gushaka inzu, gukodesha, kurara cyangwa kuzuza ibyumba, tugufasha kubona igikwiye ku giciro gihuye n’ingengo yawe.', differenceKicker: '02 / ITANDUKANIRO', differenceTitle: 'Guhuza abantu ni', differenceAccent: 'akazi kacu.', differenceText: 'Urban Stays yashinzwe kugira ngo intera iri hagati y’ahantu heza n’icumbi ryiza igabanuke.', featureOne: 'Dukorera kure, ariko turahari igihe udukeneye.', featureTwo: 'Ibikoresho bituma booking zose zihura neza.', featureThree: 'Ubufasha bujyanye n’ukuri kw’ubuzima bwawe.', work: 'Korana natwe', connected: 'Kalendari ihujwe', flexible: 'Amahirwe ahinduka', digital: 'Kugaragara kuri internet', quote: 'Icumbi ryiza ritangira mbere yo kuhagera.', cityKicker: '03 / DUHAGAZE MU RWANDA', cityTitle: 'Ubumenyi bw’iwacu.', cityAccent: 'Kugera kure.', cityText: 'Dukorera mu Rwanda kandi kure, tuzi neza aho dukorera kandi tuguhuza n’isi.', faqKicker: '04 / MENYA NEZA', faqTitle: 'Ibibazo,', faqAccent: 'bisubijwe.', contactKicker: 'TUGANIRE', contactTitle: 'Ufite igitekerezo', contactAccent: 'mu mutima?', contactText: 'Niba ushaka kugura ubutaka, gukodesha inzu, kubona icumbi ry’umuryango, kuzuza hoteli cyangwa kumenyekanisha lodge na restaurant, tubwire aho utangiriye. Tuzagufasha.', send: 'Ohereza ubutumwa', name: 'Amazina yawe', role: 'Ndi...', roleOptions: ['Nyir’inzu', 'Ukodesha', 'Nshaka inzu', 'Kugura cyangwa kugurisha ubutaka/umutungo', 'Hotel, lodge cyangwa restaurant', 'Ikindi'], select: 'Hitamo', email: 'Imeyili', space: 'Tubwire gato ku hantu hawe', spacePlaceholder: 'Ni iki wifuza kugeraho?', successTitle: 'Ubutumwa bwakiriwe.', successText: 'Murakoze kutwandikira. Tuzavugana namwe vuba tumenye byinshi ku hantu hawe.', another: 'Ohereza ubundi butumwa', footerWhatsapp: 'Twandikire kuri WhatsApp', footerMessage: 'Dutegura ahantu ho kubaho neza.', footerMeta: 'Dukorera kure, mu Rwanda' },
  fr: { language: 'Langue', whatWeDo: 'Nos services', approach: 'Notre approche', faqNav: 'FAQ', start: 'Parlons-nous', whatsapp: 'Nous écrire sur WhatsApp', heroKicker: 'PARTENAIRES HOSPITALITÉ À DISTANCE', heroTitle: 'Avancez sereinement.', heroAccent: 'Vivez urbain.', heroText: 'Nous aidons les propriétaires, locataires, hôtels et restaurants à mieux valoriser leurs espaces grâce à de meilleurs outils, de belles histoires et un accompagnement humain.', tellUs: 'Parlez-nous de votre espace', howWeWork: 'Notre façon de travailler', proof: 'Nous connectons les espaces du Rwanda au monde', cardKicker: 'LA MÉTHODE URBAN STAYS', cardTitle: 'Un partenaire.', cardAccent: 'De nombreuses possibilités.', stamp: 'ATELIER À DISTANCE', propertyKicker: 'HISTOIRES DE PROPRIÉTÉS', propertyTitle: 'Des espaces où', propertyAccent: 'l’on veut revenir.', whyKicker: '01 / POURQUOI URBAN STAYS', whyTitle: 'Votre propriété a une histoire.', whyAccent: 'Nous l’aidons à voyager.', whyText: 'L’hospitalité est plus qu’une annonce. C’est le sentiment ressenti lorsqu’on découvre un lieu, le réserve, y arrive et en parle à un proche.', explore: 'Découvrir nos services', servicesKicker: 'NOS SERVICES', servicesTitle: 'Pensé pour de', servicesAccent: 'meilleurs séjours.', servicesText: 'Du foncier et de l’immobilier à la recherche d’un logement, la location, l’hébergement ou le remplissage d’un hôtel, nous vous aidons à trouver la bonne solution au bon prix.', differenceKicker: '02 / LA DIFFÉRENCE', differenceTitle: 'La connexion est', differenceAccent: 'notre métier.', differenceText: 'Urban Stays rapproche un espace remarquable d’un séjour vraiment réussi.', featureOne: 'À distance, mais toujours présents quand vous en avez besoin.', featureTwo: 'Des outils qui synchronisent toutes vos réservations.', featureThree: 'Un accompagnement flexible, adapté à votre réalité.', work: 'Travailler avec nous', connected: 'Calendrier connecté', flexible: 'Possibilités flexibles', digital: 'Présence numérique', quote: 'Les meilleurs séjours commencent bien avant l’arrivée.', cityKicker: '03 / ENRACINÉS AU RWANDA', cityTitle: 'Une perspective locale.', cityAccent: 'Une portée plus large.', cityText: 'Nous sommes basés au Rwanda et travaillons à distance avec une compréhension concrète du territoire et une ouverture sur le monde.', faqKicker: '04 / À SAVOIR', faqTitle: 'Vos questions,', faqAccent: 'nos réponses.', contactKicker: 'PARLONS-NOUS', contactTitle: 'Un projet', contactAccent: 'en tête ?', contactText: 'Vous souhaitez acheter un terrain, louer une maison, trouver un séjour familial, remplir un hôtel ou promouvoir un lodge et un restaurant ? Dites-nous où vous en êtes, nous vous accompagnerons.', send: 'Envoyer la demande', name: 'Votre nom', role: 'Je suis...', roleOptions: ['Propriétaire', 'Locataire', 'Je cherche un logement', 'Acheter ou vendre un terrain/bien', 'Hôtel, lodge ou restaurant', 'Autre'], select: 'Choisir', email: 'Adresse e-mail', space: 'Parlez-nous de votre espace', spacePlaceholder: 'Que souhaitez-vous rendre possible ?', successTitle: 'Message reçu.', successText: 'Merci pour votre message. Nous vous contacterons bientôt pour en savoir plus sur votre espace.', another: 'Envoyer un autre message', footerWhatsapp: 'Nous écrire sur WhatsApp', footerMessage: 'Créer de meilleurs séjours.', footerMeta: 'Atelier à distance, Rwanda' },
};

const services = [
  {
    number: '01',
    icon: Layers3,
    title: 'One calendar. Every channel.',
    text: 'We connect Booking.com, Agoda and more through SiteMinder, bringing your reservations, rates and availability into one calm, easy-to-manage place.',
    tag: 'Channel management',
  },
  {
    number: '02',
    icon: Camera,
    title: 'Make your property memorable.',
    text: 'From property photography and video to thoughtful digital promotion, we help guests feel the experience before they arrive.',
    tag: 'Content & promotion',
  },
  {
    number: '03',
    icon: Globe2,
    title: 'A digital front door that works.',
    text: 'We develop clear, beautiful websites and online presentations that give your property a stronger presence and a simpler path to booking.',
    tag: 'Web & presentation',
  },
  {
    number: '04',
    icon: Home,
    title: 'Find the right place to call home.',
    text: 'Tell us what you are looking for and we will search for houses, apartments, lodges and stays that match your needs, location and budget.',
    tag: 'House hunting',
  },
  {
    number: '05',
    icon: KeyRound,
    title: 'From land to the right next step.',
    text: 'We help connect people with opportunities to buy or sell land and property, with clear conversations from first interest to handover.',
    tag: 'Land & property',
  },
  {
    number: '06',
    icon: MessageCircle,
    title: 'The human touch, handled.',
    text: 'We coordinate guest enquiries and reservations with care, keeping communication moving between guests, tenants and landlords.',
    tag: 'Guest coordination',
  },
];

const serviceTranslations: Record<Language, Record<string, { tag: string; title: string; text: string }>> = {
  en: {
    '01': { tag: 'Channel management', title: 'One calendar. Every channel.', text: 'We connect Booking.com, Agoda and more through SiteMinder, bringing reservations, rates and availability into one easy-to-manage place.' },
    '02': { tag: 'Content & promotion', title: 'Make your property memorable.', text: 'From photography and video to thoughtful digital promotion, we help guests feel the experience before they arrive.' },
    '03': { tag: 'Web & presentation', title: 'A digital front door that works.', text: 'We develop clear websites and online presentations that give your property a stronger presence and a simpler path to booking.' },
    '04': { tag: 'House hunting', title: 'Find the right place to call home.', text: 'Tell us what you need and we will search for houses, apartments, lodges and stays that match your needs, location and budget.' },
    '05': { tag: 'Land & property', title: 'From land to the right next step.', text: 'We connect people with opportunities to buy or sell land and property, with clear conversations from first interest to handover.' },
    '06': { tag: 'Guest coordination', title: 'The human touch, handled.', text: 'We coordinate guest enquiries and reservations with care, keeping communication moving between guests, tenants and landlords.' },
  },
  rw: {
    '01': { tag: 'Guhuza imbuga', title: 'Kalendari imwe. Imbuga zose.', text: 'Duhuza Booking.com, Agoda n’izindi dukoresheje SiteMinder, reservations, ibiciro n’uboneka by’ibyumba bikaba hamwe.' },
    '02': { tag: 'Amafoto no kwamamaza', title: 'Tuma umutungo wawe wibukwa.', text: 'Dukora amafoto, amashusho no kwamamaza kuri internet bituma abashyitsi bumva uko ahantu hawe hameze mbere yo kuhagera.' },
    '03': { tag: 'Urubuga no kugaragara', title: 'Urubuga rwiza rukora neza.', text: 'Dukora imbuga n’uburyo bwo kwerekana umutungo wawe, bikawufasha kugaragara no kubona bookings nyinshi.' },
    '04': { tag: 'Gushakira inzu', title: 'Shaka ahantu wita iwawe.', text: 'Tubwire ibyo ushaka maze dushakishe inzu, apartments, lodges n’andi macumbi bihuye n’ibyo ukeneye n’ingengo yawe.' },
    '05': { tag: 'Ubutaka n’umutungo', title: 'Kuva ku butaka kugeza ku cyemezo.', text: 'Duhuza abashaka kugura cyangwa kugurisha ubutaka n’imitungo, tugafasha ibiganiro kugenda neza kugeza ku musozo.' },
    '06': { tag: 'Guhuza abashyitsi', title: 'Ubufasha bwa muntu, bwitaweho.', text: 'Dukurikira ibibazo n’ama-reservations by’abashyitsi, duhuza abashyitsi, abakodesha na ba nyir’inzu.' },
  },
  fr: {
    '01': { tag: 'Gestion des canaux', title: 'Un calendrier. Tous les canaux.', text: 'Nous connectons Booking.com, Agoda et plus via SiteMinder afin de réunir réservations, tarifs et disponibilités.' },
    '02': { tag: 'Contenu & promotion', title: 'Rendez votre propriété mémorable.', text: 'De la photo à la vidéo et à la promotion digitale, nous aidons les voyageurs à ressentir l’expérience avant leur arrivée.' },
    '03': { tag: 'Web & présentation', title: 'Une vitrine digitale efficace.', text: 'Nous créons des sites et présentations clairs qui renforcent votre présence et facilitent la réservation.' },
    '04': { tag: 'Recherche de logement', title: 'Trouvez le lieu qui vous ressemble.', text: 'Dites-nous ce que vous recherchez et nous trouverons maisons, appartements, lodges et séjours selon vos besoins et votre budget.' },
    '05': { tag: 'Terrain & immobilier', title: 'Du terrain à la bonne décision.', text: 'Nous mettons en relation acheteurs et vendeurs de terrains et de biens avec des échanges clairs jusqu’à la conclusion.' },
    '06': { tag: 'Coordination voyageurs', title: 'Le contact humain, bien accompagné.', text: 'Nous coordonnons les demandes et réservations en gardant le lien entre voyageurs, locataires et propriétaires.' },
  },
};

const faqTranslations: Record<Language, [string, string][]> = {
  en: [['Do you manage the property itself?', 'Urban Stays is a remote workshop and hospitality partner. We connect property owners, landlords and tenants with the right tools and support, without being a physical property manager.'], ['How does your pricing work?', 'Our pricing is flexible rather than fixed. We shape the right scope around your property, goals and the services you actually need.'], ['What is SiteMinder?', 'SiteMinder is the channel manager we connect with to bring hotel and accommodation booking platforms together.']],
  rw: [['Muyobora umutungo ubwawo?', 'Urban Stays ikorera kure kandi ihuza ba nyir’imitungo, ba nyir’inzu n’abakodesha n’ibikoresho n’ubufasha bukwiye, tutari company ifite ibiro by’ahantu runaka.'], ['Ibiciro byanyu bikora bite?', 'Ibiciro byacu birahinduka bitewe n’icyo ukeneye. Turareba umutungo wawe, intego zawe na serivisi zikwiye.'], ['SiteMinder ni iki?', 'SiteMinder ni uburyo duhuza na booking platforms kugira ngo amahoteli n’amacumbi ayobore reservations zayo hamwe.']],
  fr: [['Gérez-vous directement la propriété ?', 'Urban Stays est un atelier à distance et un partenaire d’hospitalité. Nous mettons en relation propriétaires, bailleurs et locataires avec les bons outils, sans être un gestionnaire physique.'], ['Comment fonctionne votre tarification ?', 'Nos tarifs sont flexibles plutôt que fixes. Nous adaptons le périmètre à votre propriété, vos objectifs et vos besoins.'], ['Qu’est-ce que SiteMinder ?', 'SiteMinder est l’outil qui nous permet de réunir les plateformes de réservation des hôtels et hébergements.']],
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const content = translations[language];

  const changeLanguage = (value: Language) => {
    setLanguage(value);
    document.documentElement.lang = value === 'rw' ? 'rw' : value;
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main className="site-shell">
      <nav className="nav-wrap" aria-label="Main navigation">
        <button className="brand" onClick={() => scrollTo('top')} aria-label="Urban Stays home">
          <img className="brand-logo" src="/images/WhatsApp_Image_2026-10-29_at_18.38.27 copy 2.jpeg" alt="Urban Stays Apartments Vacation Rwanda" />
        </button>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <button onClick={() => scrollTo('services')}>{content.whatWeDo}</button>
          <button onClick={() => scrollTo('approach')}>{content.approach}</button>
          <button onClick={() => scrollTo('faq')}>{content.faqNav}</button>
          <label className="language-picker"><span>{content.language}</span><select value={language} onChange={(event) => changeLanguage(event.target.value as Language)} aria-label={content.language}><option value="en">English</option><option value="rw">Kinyarwanda</option><option value="fr">Français</option></select></label>
          <button className="nav-cta" onClick={() => scrollTo('contact')}>{content.start} <ArrowRight size={16} /></button>
          <a className="nav-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">{content.whatsapp}</a>
        </div>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> {content.heroKicker}</div>
          <h1>{content.heroTitle}<br /><span>{content.heroAccent}</span></h1>
          <p className="hero-lede">{content.heroText}</p>
          <div className="hero-actions">
            <button className="button button-dark" onClick={() => scrollTo('contact')}>{content.tellUs} <ArrowRight size={17} /></button>
            <button className="play-link" onClick={() => scrollTo('approach')}><span className="play-icon"><Play size={12} fill="currentColor" /></span> {content.howWeWork}</button>
          </div>
          <div className="hero-proof"><span className="proof-dot" /> {content.proof}</div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame"><img src={photos.hero} alt="Sunlight filling a welcoming apartment" /></div>
          <div className="hero-image-accent" />
          <div className="hero-card"><span className="card-kicker">{content.cardKicker}</span><strong>{content.cardTitle}<br /><i>{content.cardAccent}</i></strong><span className="card-arrow"><ArrowRight size={16} /></span></div>
          <div className="hero-stamp"><Sparkles size={15} /><span>{content.stamp}</span></div>
        </div>
      </section>

      <section className="intro-band" id="approach">
        <div className="section-label">{content.whyKicker}</div>
        <div className="intro-content"><h2>{content.whyTitle}<br /><span>{content.whyAccent}</span></h2><div><p>{content.whyText}</p><button className="text-link" onClick={() => scrollTo('services')}>{content.explore} <ArrowRight size={16} /></button></div></div>
      </section>

      <section className="services-section" id="services">
        <div className="services-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> {content.servicesKicker}</div><h2>{content.servicesTitle}<br /><span>{content.servicesAccent}</span></h2></div><p>{content.servicesText}</p></div>
        <div className="service-grid">{services.map(({ number, icon: Icon }) => { const service = serviceTranslations[language][number]; return <article className="service-card" key={number}><div className="service-top"><span>{number}</span><Icon size={23} strokeWidth={1.7} /></div><div><span className="service-tag">{service.tag}</span><h3>{service.title}</h3><p>{service.text}</p></div><button className="circle-arrow" onClick={() => scrollTo('contact')} aria-label={`${service.tag}`}><ArrowRight size={17} /></button></article>; })}</div>
      </section>

      <section className="feature-section">
        <div className="feature-image"><img src={photos.room} alt="Warm modern boutique accommodation" /><div className="image-caption"><span>{content.propertyKicker}</span><strong>{content.propertyTitle}<br /><i>{content.propertyAccent}</i></strong></div></div>
        <div className="feature-copy"><div className="section-label">{content.differenceKicker}</div><h2>{content.differenceTitle}<br /><span>{content.differenceAccent}</span></h2><p>{content.differenceText}</p><div className="feature-list"><div><Check size={17} /><span>{content.featureOne}</span></div><div><Check size={17} /><span>{content.featureTwo}</span></div><div><Check size={17} /><span>{content.featureThree}</span></div></div><button className="button button-outline" onClick={() => scrollTo('contact')}>{content.work} <ArrowRight size={17} /></button></div>
      </section>

      <section className="numbers-section"><div className="number-item"><strong>01</strong><span>{content.connected}</span></div><div className="number-item"><strong>∞</strong><span>{content.flexible}</span></div><div className="number-item"><strong>24/7</strong><span>{content.digital}</span></div><div className="number-quote"><BarChart3 size={22} /><p>“{content.quote}”</p></div></section>

      <section className="city-section"><img src={photos.city} alt="Kigali cityscape at sunset" /><div className="city-overlay"><div className="section-label light">{content.cityKicker}</div><h2>{content.cityTitle}<br /><span>{content.cityAccent}</span></h2><p>{content.cityText}</p><button className="button button-light" onClick={() => scrollTo('contact')}>{content.start} <ArrowRight size={17} /></button></div></section>

      <section className="faq-section" id="faq"><div className="section-label">{content.faqKicker}</div><div className="faq-layout"><h2>{content.faqTitle}<br /><span>{content.faqAccent}</span></h2><div className="faq-list">{faqTranslations[language].map(([question, answer], index) => <div className={`faq-item ${openFaq === index ? 'active' : ''}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><ChevronDown size={18} /></button>{openFaq === index && <p>{answer}</p>}</div>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="contact-copy"><div className="eyebrow light"><span className="eyebrow-line" /> {content.contactKicker}</div><h2>{content.contactTitle}<br /><i>{content.contactAccent}</i></h2><p>{content.contactText}</p><div className="contact-details"><a href="mailto:urbanstayrw@gmail.com"><Send size={15} /> urbanstayrw@gmail.com</a><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp: 0798427718</a><a href="https://www.instagram.com/urbanstayz__?rpxt=MW9ndmh6cWxieGp3cA==" target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram: @urbanstayz__</a><a href="https://www.tiktok.com/@urbanstayz?_r=1&_t=ZS-9BQk5vNrpp7" target="_blank" rel="noreferrer"><Play size={15} /> TikTok: @urbanstayz</a></div></div><div className="contact-form-wrap">{sent ? <div className="success-message"><span className="success-icon"><Check size={25} /></span><h3>{content.successTitle}</h3><p>{content.successText}</p><button className="text-link light-link" onClick={() => setSent(false)}>{content.another} <ArrowRight size={16} /></button></div> : <form onSubmit={handleSubmit}><div className="form-row"><label>{content.name}<input required type="text" placeholder="Jane Doe" /></label><label>{content.role}<select defaultValue=""><option value="" disabled>{content.select}</option>{content.roleOptions.map((option) => <option key={option}>{option}</option>)}</select></label></div><label>{content.email}<input required type="email" placeholder="you@example.com" /></label><label>{content.space}<textarea required rows={4} placeholder={content.spacePlaceholder}></textarea></label><button className="button button-light form-submit" type="submit">{content.send} <ArrowRight size={17} /></button></form>}</div></section>

      <footer><a className="footer-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">{content.footerWhatsapp} <ArrowRight size={15} /></a><button className="brand footer-brand" onClick={() => scrollTo('top')}><img className="brand-logo" src="/images/WhatsApp_Image_2026-10-29_at_18.38.27 copy 2.jpeg" alt="Urban Stays Apartments Vacation Rwanda" /></button><p>{content.footerMessage}</p><span className="footer-meta">© 2026 Urban Stays <span /> {content.footerMeta}</span></footer>
    </main>
  );
}

export default App;
