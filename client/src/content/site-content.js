
export const brand = {
  name: 'AUM Health',
  tagline: 'One Brand. Complete Care.',
};

export const nav = {
  loginLink: { label: 'Login', href: 'https://aumhealth.fusehealth.com/signin' },
  popupLinks: [
    { label: 'Weight Loss', href: '/#weight-loss' },
    { label: 'Supplements', href: '/#supplements' },
    { label: 'FAQs', href: '/#faq' },
  ],
  popupFooterLinks: [
    { label: 'Contact Support', href: '/#contact' },
    { label: 'About Us', href: '#' },
  ],
};

export const hero = {
  headingParts: ['Healthcare, ', { highlight: 'redefined' }, ' for real life.'],
  subhead:
    'We provide medical care online simple, direct, and led by licensed providers.',
  categories: [
    {
      key: 'weight-loss',
      href: '#weight-loss',
      label: 'Weight Loss',
      style: 'photo',
      tint: '#e3f2e8',
      image: '/assets/weightlosssection/w1.jpeg',
    },
  ],
  badges: [
    { label: 'Licensed Medical Providers', icon: 'stethoscope' },
    { label: 'Online care', icon: 'cursor' }, // was '100% Online' (some states require a live visit)
    { label: 'Clear Pricing', icon: 'dollar' },
    { label: 'Shipped to Your Door', icon: 'truck' },
  ],
};

export const glpSection = {
  id: 'weight-loss',
  eyebrow: 'Provider-Guided GLP-1 Care',
  headingParts: ['Weight loss ', { highlight: 'support' }, ' with personalized care'], // was 'made easy'
  productImage: '/assets/weightlosssection/weight-loss-vial.jpeg',
  checklistCaption: 'Everything you need  included:',
  checklist: ['Online care', 'Fast & discreet shipping'], // was 'Online provider visit'
  collageImages: [
    { src: '/assets/weightlosssection/weight-loss-1.jpeg', alt: 'AUM Health weight loss patient staying active at home' },
    { src: '/assets/weightlosssection/weight-loss-2.jpeg', alt: 'AUM Health weight loss patient living life on the go' },
  ],
  secondaryHeading: 'A smarter approach to weight loss, built around you',
  secondaryBody:
    'Find the right GLP-1 medication with the confidence that comes from care reviewed by a licensed provider.',
  cta: { label: 'Get Started', href: '#get-started' },
  pricingCards: [
    {
      title: 'Wegovy®', // was 'Compounded Semaglutide' (see removedCompoundedCards)
      safetyLink: { label: 'View Important Safety Information', href: 'https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=wegovy' },
      price: '$320', // pricing kept as-is per client for now
      priceNote: '/ month*',
      image: '/assets/weightlosssection/weight-loss-vial.jpeg',
      description: '',
      checklist: ['Online Provider Visit', 'Prescription, if appropriate', 'Discreet Home Delivery', 'Ongoing Support'],
      cta: { label: 'Get Started Today', href: 'https://app.aumhealth.io/programs/4f55a00e-23a1-4a8b-836f-80e050b8249d' }, // TODO: this is still the old compounded semaglutide program link; client to provide the Wegovy checkout link
    },
    {
      title: 'Zepbound®', // was 'Compounded Tirzepatide' (see removedCompoundedCards)
      safetyLink: { label: 'View Important Safety Information', href: 'https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=zepbound' },
      price: '$425', // pricing kept as-is per client for now
      priceNote: '/ month*',
      image: '/assets/weightlosssection/weight.jpeg',
      description: '',
      checklist: ['Online Provider Visit', 'Prescription, if appropriate', 'Discreet Home Delivery', 'Ongoing Support'],
      cta: { label: 'Get Started Today', href: 'https://app.aumhealth.io/programs/f51225ca-accf-4ca1-b224-6baef02651b3' },
    },
  ],
  features: [
    {
      title: 'Everything, all in one place',
      body: 'Track your progress, check in with your provider, and manage your care in your all-in-one patient portal.',
      image: '/assets/glp/portal-app-photo.svg',
    },
  ],
  disclaimer:
    'Prescriptions are issued only after an online consultation with an independent licensed provider. Some states require a live visit. Prescribed medications are dispensed by The Pharmacy Hub, a state-licensed pharmacy.',
};

export const supplementSection = {
  id: 'supplements',
  tint: 'supplements',
  eyebrow: 'Purpose-Driven Supplementation',
  headingParts: ['Supplements with the ', { highlight: 'power to boost' }, ' real results'],
  productImage: '/assets/supplementsection/supplements-family.jpeg',
  checklistCaption: 'What better support looks like',
  checklist: [
    'Clean, transparent ingredients',
    'Built to support daily health',
    'Evidence-based dosing',
    'Doctor-formulated blends',
    'High-quality sourcing',
  ],
  collageImages: [
    { src: '/assets/supplementsection/supplements-1.jpeg', alt: 'AUM Health supplement patient lifestyle photo' },
    { src: '/assets/supplementsection/supplements-2.jpeg', alt: 'AUM Health supplement patient lifestyle photo' },
  ],
  secondaryHeading: 'Support that helps you feel better over time',
  secondaryBody:
    'Doctor-designed formulas made with quality ingredients and evidence-based dosing to support your body day after day.',
  cta: { label: 'Get Started', href: '#get-started' },
  contentPending: true, // PLACEHOLDER: client to send supplement PDF with final positioning copy
};


export const supplementBanner = {
  image: '/assets/supplementsection/supplements-family.jpeg',
  tagline: 'Doctor-formulated blends, built to support how your body works every single day.',
};

// Placed where the supplements section used to be while it's paused (see App.jsx).
export const medicalDisclaimerSection = {
  id: 'supplements',
  howItWorksImage: '/assets/how-it-works/how-it-works.jpeg',
  howItWorksImageAlt: 'AUMhealth How It Works: choose your treatment, complete medical intake, licensed provider review, prescription if medically appropriate, pharmacy fulfillment, and delivery.',
  disclaimers: [
    {
      heading: 'Medical Disclaimer',
      body: 'AUMhealth is a concierge telehealth platform that facilitates access to independent, licensed healthcare providers throughout the United States. AUMhealth does not itself provide medical care, diagnose medical conditions, make treatment decisions, write prescriptions, or dispense medications. All medical consultations, clinical evaluations, treatment recommendations, and prescription decisions are made solely by independent licensed healthcare providers exercising their professional medical judgment. Prescription medications are available only when a licensed healthcare provider determines they are medically appropriate following an individual evaluation.',
    },
    {
      heading: 'Compounded Medication Notice',
      body: 'Compounded medications are individually prepared prescription medications produced by licensed compounding pharmacies in accordance with applicable federal and state requirements. Compounded medications are not FDA-approved, and the FDA does not review or verify compounded medications for safety, effectiveness, or quality before they are marketed. When permitted by applicable law, a licensed healthcare provider may prescribe a compounded medication when, in the provider’s independent professional judgment, it is medically appropriate for an individual patient. The availability of any compounded medication is subject to clinical eligibility, provider determination, pharmacy availability, and applicable law.',
    },
    {
      heading: 'Clinical Partners',
      body: 'AUMhealth facilitates access to healthcare services through independent third-party partners, including Beluga Health for clinical care, The Pharmacy Hub for prescription fulfillment, and independent laboratory partners for diagnostic testing. These organizations operate independently and are responsible for the healthcare, pharmacy, laboratory, and other clinical services they provide.',
    },
  ],
};

export const sexualHealthSection = {
  id: 'sexual-health',
  tint: 'sexual-health',
  eyebrow: 'Care for Confidence & Intimacy',
  headingParts: ['Sexual health support, built around ', { highlight: 'you and your partner' }],
  checklistCaption: 'Benefits that make a difference',
  checklist: [
    'Doctor-prescribed treatment options',
    'Improved confidence & performance',
    'Judgment-free, confidential care',
    '1:1 physician guidance',
    'Fast & discreet shipping',
  ],
  collageImages: [
    { src: 'https://images.unsplash.com/photo-1636280788355-550a9496655d?q=80&w=400&auto=format&fit=crop', alt: 'AUM Health sexual health lifestyle photo' },
    { src: 'https://images.unsplash.com/photo-1525206809752-65312b959c88?q=80&w=400&auto=format&fit=crop', alt: 'AUM Health sexual health lifestyle photo' },
  ],
  secondaryHeading: 'Confidential care for a more fulfilling connection',
  secondaryBody:
    'Licensed providers offer judgment-free consultations and treatment options tailored to your needs, delivered discreetly to your door.',
  cta: { label: 'Get Started', href: '#get-started' },
};

// Men's Health is paused (see App.jsx). mensHealthSection below plus these two are everything needed to restore it.
export const mensHealthNavLink = { label: "Men's Health", href: '/#mens-health' }; // was in nav.popupLinks, after Supplements

export const mensHealthHeroCategory = {
  key: 'mens-health',
  href: '#mens-health',
  label: "Men's Health",
  style: 'photo',
  tint: '#efe6d8',
  image: '/assets/menhealth/hman.jpeg',
}; // was in hero.categories, after Weight Loss

// The two compounded GLP-1 pricing cards, replaced by Wegovy / Zepbound (glpSection.pricingCards).
export const removedCompoundedCards = [
  {
    title: 'Compounded Semaglutide',
    price: '$199',
    priceNote: '/ month*',
    image: '/assets/weightlosssection/weight-loss-vial.jpeg',
    description: '',
    checklist: ['Online Provider Visit', 'Prescription, if appropriate', 'Discreet Home Delivery', 'Ongoing Support'],
    cta: { label: 'Get Started Today', href: 'https://app.aumhealth.io/programs/a6a02cb4-c2de-44d4-8184-571b2e22eb1e' },
  },
  {
    title: 'Compounded Tirzepatide',
    price: '$233',
    priceNote: '/ month*',
    image: '/assets/weightlosssection/weight.jpeg',
    description: '',
    checklist: ['Online Provider Visit', 'Prescription, if appropriate', 'Discreet Home Delivery', 'Ongoing Support'],
    cta: { label: 'Get Started Today', href: 'https://app.aumhealth.io/programs/ace215b5-0232-45c6-b22f-39bd059a48e5' },
  },
];

export const mensHealthSection = {
  id: 'mens-health',
  tint: 'mens-health',
  eyebrow: 'Care for Energy & Everyday Wellness',
  headingParts: ["Men's healthcare, built for men who ", { highlight: 'expect more' }],

  checklistCaption: 'Benefits that make a difference',
  checklist: ['Energy levels', 'Mental focus', 'Fast & discreet shipping'],
  collageImages: [
    { src: '/assets/menhealth/mens-health-1.jpeg', alt: "AUM Health men's health lifestyle photo" },
    { src: '/assets/menhealth/mens-health-2.jpeg', alt: "AUM Health men's health lifestyle photo" },
  ],
  secondaryHeading: 'Care designed to help you feel sharper and more in control',
  secondaryBody:
    'Doctor-guided care for energy and focus, with treatment plans tailored to your goals and adjusted as your body responds.',
  cta: { label: 'Get Started', href: 'https://app.aumhealth.io/programs/e4648819-318d-4214-83b5-d69b3cfe83cb' },
};

// Peptides & Longevity is paused (see App.jsx). Everything needed to restore it is kept here:
// the section below, plus the nav link and hero tile that were removed with it.
export const peptidesNavLink = { label: 'Peptides & Longevity', href: '/#peptides' }; // was in nav.popupLinks, after Men's Health

export const peptidesHeroCategory = {
  key: 'peptides',
  href: '#peptides',
  label: 'Peptides & Longevity',
  style: 'photo',
  tint: '#eceffb',
  image: '/assets/peptides/pep.jpeg',
}; // was in hero.categories, after Weight Loss

export const peptidesSection = {
  id: 'peptides',
  tint: 'peptides',
  eyebrow: 'Advanced Peptide & Longevity Support',
  headingParts: ['Peptide therapy for ', { highlight: 'recovery, performance & longevity' }],
  productImage: '/assets/peptides/pep.jpeg',
  checklistCaption: 'Benefits that make a difference',
  checklist: [
    'Doctor-guided peptide protocols',
    'Support for recovery & performance',
    'Cellular health & healthy aging',
    'Personalized dosing plans',
    'Fast & discreet shipping',
  ],
  collageImages: [
    { src: '/assets/peptides/peptides-1.jpeg', alt: 'AUM Health peptide therapy patient staying active' },
    { src: '/assets/peptides/peptides-2.jpeg', alt: 'AUM Health peptide therapy community group workout' },
  ],
  secondaryHeading: 'Science-backed support for how you recover and age',
  secondaryBody:
    'Doctor-guided peptide protocols designed to support recovery, performance, and long-term cellular health, personalized to your goals.',
  cta: { label: 'Get Started', href: 'https://app.aumhealth.io/programs/9cc54b88-e50f-4f48-905b-9980f3eff091' },
};

export const womensHealthSection = {
  id: 'womens-health',
  tint: 'womens-health',
  eyebrow: "Care Designed for Women's Health",
  headingParts: ['Whole-body ', { highlight: 'care for her' }, ' balance, vitality, and confidence'],
  checklistCaption: 'Benefits that support every stage',
  checklist: [
    'Hormone balance',
    'Healthy weight management',
    'Hair strength & growth support',
    'Skin health & radiance',
    'Fast & discreet shipping',
  ],
  collageImages: [
    { src: 'https://images.unsplash.com/photo-1518708909080-704599b19972?q=80&w=400&auto=format&fit=crop', alt: "AUM Health women's health lifestyle photo" },
    { src: 'https://images.unsplash.com/photo-1542463667-d6ed44b2ef68?q=80&w=400&auto=format&fit=crop', alt: "AUM Health women's health lifestyle photo" },
  ],
  secondaryHeading: 'Support that evolves with your body',
  secondaryBody:
    'Doctor-guided care for weight, hormones, hair, and skin, with personalized treatment plans designed to support your health through every stage of life.',
  comingSoon: true, 
};

// Hair is paused (see App.jsx). hairSection below plus these two are everything needed to restore it.
export const hairNavLink = { label: 'Hair Serum', href: '/#hair' }; // was in nav.popupLinks, last item

export const hairHeroCategory = {
  key: 'hair',
  href: '#hair',
  label: 'Hair Serum',
  style: 'photo',
  tint: '#faf3e6',
  image: '/assets/hairrepair/hairs.jpeg',
}; // was in hero.categories, last item

export const hairSection = {
  id: 'hair',
  tint: 'hair',
  eyebrow: 'Hair Care Support',
  headingParts: [{ highlight: 'Personalized care' }, ' for your hair and scalp'],
  productImage: '/assets/hairrepair/hairs.jpeg',
  checklistCaption: 'Personalized Hair Support',
  checklist: [
    'Targeted scalp and follicle support',
    'Long-term hair care approach',
    'Fast shipping',
  ],
  collageImages: [
    { src: '/assets/hairrepair/menwithhair.jpeg', alt: 'AUM Health hair care patient' },
    { src: 'https://images.unsplash.com/photo-1619218533116-f050e7d91d91?q=80&w=400&auto=format&fit=crop', alt: 'AUM Health hair care lifestyle photo' },
  ],
  secondaryHeading: 'Hair care to help you look and feel your best',
  secondaryBody:
    'Our hair serum is formulated to nourish the scalp and support healthier-looking hair.',
  cta: { label: 'Get Started', href: 'https://app.aumhealth.io/programs/e66e4f22-3903-4e6f-8511-431ac36787b2' },
};

export const skincareSection = {
  id: 'skincare',
  tint: 'skincare',
  eyebrow: 'Care for Healthier, Clearer Skin',
  headingParts: ['Personalized care for ', { highlight: 'healthier, clearer skin' }],
  productImage: '/assets/products/skincare.jpg',
  imagePlaceholder: true, 
  checklistCaption: 'Benefits that make a difference',
  checklist: [
    'Acne & breakout treatment',
    'Anti-aging & fine line support',
    'Hyperpigmentation & tone correction',
    'Dermatologist-guided formulas',
    'Fast & discreet shipping',
  ],
  collageImages: [
    { src: 'https://images.unsplash.com/photo-1694147185194-f91cd8a50680?q=80&w=400&auto=format&fit=crop', alt: 'AUM Health skincare lifestyle photo' },
    { src: 'https://images.unsplash.com/photo-1630398777614-8797b73c4e00?q=80&w=400&auto=format&fit=crop', alt: 'AUM Health skincare lifestyle photo' },
  ],
  secondaryHeading: 'Clearer, healthier skin backed by dermatology-grade care',
  secondaryBody:
    'Doctor-guided treatment plans for acne, aging, and tone, using clinically supported ingredients and dosing tailored to your skin.',
  cta: { label: 'Get Started', href: '#get-started' },
  comingSoon: true,
};

export const coachingSection = {
  id: 'care-coaching',
  eyebrow: 'Better Is Possible — And We Built For It.',
  heading: 'Modern healthcare, built around you',
  headingHighlight: 'built around you',
  badge: 'With you from start to success',
  photo: '/assets/doctors/doctor-2.svg', 
  cardHeading: 'Care coaching and nutrition support',
  body: "Our care coaching team, led by certified medical assistants and registered dietitians, helps answer questions about your medication, program, and day-to-day lifestyle changes — so you have the guidance you need to stay on track and see results.",
  closingLine: "We're creating a better healthcare experience, and the details matter",
  closingLink: "We're here for those details",
};

export const doctorsSection = {
  id: 'our-doctors',
  eyebrow: 'Our Doctors',
  heading: 'Licensed providers, ready to guide your care',
  body: 'Every AUM Health treatment plan is reviewed and prescribed by an independent, state-licensed provider through our clinical partner network — the same doctor-led model used across telehealth.',
  isPlaceholderContent: true,
  doctors: [
    { name: 'Provider bio pending', credential: 'Licensed Physician', photo: '/assets/doctors/doctor-1.svg' },
    { name: 'Provider bio pending', credential: 'Licensed Nurse Practitioner', photo: '/assets/doctors/doctor-2.svg' },
    { name: 'Provider bio pending', credential: 'Licensed Physician', photo: '/assets/doctors/doctor-3.svg' },
  ],
};

export const testimonials = {
  id: 'testimonials',
  eyebrow: 'Those Who Chose AUM Health',
  heading: "There's a reason people are raving about us.",
 
  isPlaceholderContent: true,
  items: [
    {
      quote: 'GLP-1 really helped me in my journey. The whole process felt simple from day one.',
      name: 'Jack',
      role: 'Weight Loss Patient',
      photo: 'https://images.unsplash.com/photo-1531750026848-8ada78f641c2?q=80&w=400&auto=format&fit=crop',
    },
    {
      quote: 'The hair restoration program is the first thing that has actually worked for me.',
      name: 'William',
      role: 'Hair Care Patient',
      photo: 'https://images.unsplash.com/photo-1474176857210-7287d38d27c6?q=80&w=400&auto=format&fit=crop',
    },
    {
      quote: 'Sexual health medication really helped me get my confidence back.',
      name: 'Sophia',
      role: 'Sexual Health Patient',
      photo: 'https://images.unsplash.com/photo-1567516364473-233c4b6fcfbe?q=80&w=400&auto=format&fit=crop',
    },
    {
      quote: 'Quick, easy, and the care team actually answers your questions.',
      name: 'Daniel',
      role: 'AUM Health Patient',
      photo: 'https://images.unsplash.com/photo-1680444602159-cd8b9abe4698?q=80&w=400&auto=format&fit=crop',
    },
    {
      quote: "I finally found a program I could stick with  and it's working.",
      name: 'Olivia',
      role: 'AUM Health Patient',
      photo: 'https://images.unsplash.com/photo-1615751596346-9df8006e5381?q=80&w=400&auto=format&fit=crop',
    },
  ],
};

// FAQ answers are drawn from the site's existing disclaimers/footer. Keep NAD out of this list (client request).
export const faqSection = {
  id: 'faq',
  heading: 'Frequently Asked Questions',
  items: [
    {
      question: 'What is AUM Health?',
      answer:
        'AUMhealth is a concierge telehealth platform that connects you with independent, licensed healthcare providers. AUMhealth does not itself provide medical care, make treatment decisions, write prescriptions, or dispense medications.',
    },
    {
      question: 'How does it work?',
      answer:
        'Choose your treatment and complete a medical intake. An independent licensed provider reviews it and, if a prescription is medically appropriate, it is sent to a partner pharmacy that ships it to you. Some states require a live visit with a provider, and your provider may request one.',
    },
    {
      question: 'Is a prescription guaranteed?',
      answer:
        'No. A prescription is issued only if an independent licensed provider determines it is medically appropriate for you after reviewing your information. Starting a program does not guarantee a prescription.',
    },
    {
      question: 'What are compounded medications?',
      answer:
        'Compounded medications are individually prepared prescription medications made by licensed compounding pharmacies. They are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality before they are marketed. A provider may prescribe one only when it is medically appropriate for you and permitted by applicable law.',
    },
    {
      question: 'Is insurance required?',
      answer:
        'No. AUMhealth programs are self-pay and insurance is not billed. Current pricing is shown on each program.',
    },
    {
      question: 'Where is AUM Health available?',
      answer:
        'We serve patients in 46 states. We do not currently provide services in Alaska, Mississippi, New Jersey or Texas.',
    },
    {
      question: 'How do I contact support?',
      answer: 'Email help@AUMhealth.io or call +1 954 271 5250 and our team will help.',
    },
  ],
};

export const guaranteeStrip = {
  items: [
    { label: 'Free, expedited delivery', icon: 'truck' },
    { label: 'Provider-led plan', icon: 'stethoscope' },
    { label: 'No hidden fees', icon: 'dollar' },
  ],
};

// Copy pulled for LegitScript approval. Kept so it can be restored (or reworded) later.
// Nothing here is rendered; "was in" says where each piece used to live.
export const removedForLegitScript = {
  glpSection: {
    checklist: [ // was glpSection.checklist (replaced by 'Online provider visit', 'Fast & discreet shipping')
      '1:1 physician guidance',
      'Free dietician visits & care coaching included*',
      '24/7 support',
      'Fast & discreet shipping',
    ],
    secondaryBody: 'Find the right GLP-1 medication with the confidence that comes from knowing it is doctor-approved.',
    pricingCardChecklistItem: 'Prescription Included', // now 'Prescription, if appropriate' on both cards
    feature: { // was the 2nd entry of glpSection.features
      title: 'Unlimited 24/7 support',
      body: 'Medical support continues throughout your care, whenever you need it.',
      image: 'https://images.unsplash.com/photo-1766066014237-00645c74e9c6?q=80&w=200&auto=format&fit=crop',
    },
  },
  mensHealthSection: {
    eyebrow: 'Care for Energy, Hormones & Performance',
    checklist: ['Physical performance', 'Hormone balance', 'Energy levels', 'Mental focus', 'Fast & discreet shipping'],
    secondaryHeading: 'Care designed to help you feel stronger, sharper, and more in control',
    secondaryBody:
      'Doctor-guided care for hormones, energy, and performance, with treatment plans tailored to your goals and adjusted as your body responds.',
  },
  hairSection: {
    headingParts: [{ highlight: 'Proven care' }, ' for thinning hair and regrowth'],
    checklistCaption: 'Personalized Support for Lasting Hair Results',
    checklistItem: 'Clinically backed regrowth ingredients', // was first item of hairSection.checklist
    secondaryBody:
      'Revitalize your roots and restore fuller-looking hair with our powerful hair regrowth serum, formulated to nourish the scalp and support visibly thicker, healthier strands.',
  },
  guaranteeStripItem: { label: 'AUM Health Guarantee', icon: 'badge' }, // was first item of guaranteeStrip.items
  guaranteeStripCoachingLabel: 'Doctor-led plans & coaching', // now 'Doctor-led plans'; restore once coaching is offered
  hairSectionSoftened: { // second pass; the live hairSection now uses softer wording
    eyebrow: 'Targeted Hair Restoration',
    headingParts: [{ highlight: 'Personalized care' }, ' for thinning hair and regrowth'],
    checklistItem: 'Long-term hair density approach',
    imageAlts: ['AUM Health hair restoration patient', 'AUM Health hair restoration lifestyle photo'],
    secondaryHeading: 'Advanced hair regrowth care to help you look and feel your best',
    secondaryBody:
      'Revitalize your roots and restore fuller-looking hair with our hair regrowth serum, formulated to nourish the scalp and support healthier strands.',
  },
};

export const footer = {
  contact: {
    email: 'help@AUMhealth.io',
    phone: '+1 954 271 5250',
  },
  resultsDisclaimer: [
    '*Results vary based on starting weight and program adherence. Inches lost from hips, waist, chest, thighs and arms in the first month. Patients exercised daily and ate a reduced-calorie diet. Their fat loss is not typical. Results may vary. Medication prescriptions are at the discretion of medical providers and may not be suitable for everyone. AUM Health patients typically result in 1-2 lbs per week weight loss after 4 weeks, involving a healthy diet and exercise changes. Consult a healthcare professional before using medication or starting any weight loss program. *Based on the average weight loss as reported by patients without diabetes who reached and maintained a dose of 2.4 mg/week of GLP-1 treatment, along with a reduced-calorie diet and increased physical activity.',
    'Medication is included in the cost of the AUM Health Program. Wegovy is FDA-approved for weight loss. Ozempic is FDA-approved for type 2 diabetes treatment but may be prescribed for weight loss. The trademarks, service marks, trade names (Wegovy®, Ozempic®), and products displayed on this website are protected and belong to their respective owners. Medical treatment is provided by our affiliated professional medical corporations and associations. No data, photos, claims, or other information on this site is derived from clinical trials or studies; all such content is representative of AUM Health patient experience only.',
    'Certain materials on this website, including text, images, and other media, may be generated or enhanced using artificial intelligence technologies. No representation or warranty is made regarding the accuracy, completeness, or reliability of such content. Individuals appearing in advertisements may be actors or models.',
    'Testimonials on this website reflect illustrative AUM Health patient experiences. For patient privacy, images representing those testimonials use stock photography models.',
    'By accepting our Terms of Use, you additionally understand and agree that AUM Health is not acting as a pharmacy, nor does AUM Health control or interfere with any such services. You understand and agree that you may be entering into a relationship with a pharmacy, pharmacist, and/or pharmacy group as a separate third-party entity. Partner pharmacy details will be listed here once finalized.',
  ],
  statesNotOperationalNotice:
    'We serve patients in 46 states. We do not currently provide services in Alaska, Mississippi, New Jersey or Texas.',
  legalEntity: 'QH Token, Inc.',
  legalEntityAddress: '30 N. Gould St Ste 4000, Sheridan, WY 82801',
  partners: [
    { label: 'Beluga Health', href: 'https://www.belugahealth.com' },
    { label: 'The Pharmacy Hub', href: 'https://pharmacyhub.com/' },
  ],
  showCertificationBadge: false,
  // LegitScript certification seal (code supplied by LegitScript). Shown at its native 73x79 size;
  // LegitScript advises against scaling it with CSS.
  legitScriptSeal: {
    href: 'https://www.legitscript.com/websites/?checker_keywords=aumhealth.io',
    title: 'Verify LegitScript Approval for www.aumhealth.io',
    src: 'https://static.legitscript.com/seals/52520283.png',
    alt: 'Verify Approval for www.aumhealth.io',
    width: 73,
    height: 79,
  },
  pharmacyBlurb:
    'We are partnered with multiple USA certified pharmacies to bring the best product and overall experience to our membership. Our team meets regularly with pharmacies to discuss any product shortages, shipping delays, and get updated reports on their medication testing.',
  pharmacyPartners: [], 
  policyLinks: [
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Privacy Practices', href: '/privacy-practices' },
    { label: 'Refund Policy', href: '/refund-policy' },
    { label: 'Medical Consent', href: '/medical-consent' },
    { label: 'Telehealth Consent', href: '/telehealth-consent' },
    { label: 'For California Residents', href: '/california-residents' },
    { label: 'Bill of Rights', href: '/bill-of-rights' },
  ],
  copyright: `© ${new Date().getFullYear()} AUM Health. All rights reserved`,
};
