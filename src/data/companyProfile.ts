export interface LeaderProfile {
  id: string;
  name: string;
  designation: string;
  photo: string;
  bio: string;
  quote: string;
  visionStatement: string;
  email: string;
  phone: string;
  messageHeading: string;
  message: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
}

export interface CompanyProfile {
  businessName: string;
  tagline: string;
  businessType: string;
  industry: string;
  mobileNumber: string;
  whatsappNumber: string;
  emailAddress: string;
  address: {
    street: string;
    area: string;
    postOffice: string;
    taluka: string;
    district: string;
    state: string;
    pinCode: string;
    country: string;
    fullAddress: string;
  };
  mission: string;
  vision: string;
  coreValues: string[];
  whyChooseUs: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  founders: LeaderProfile[];
  workingHours: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  whatsappQrCodeText: string;
  story: string;
  qualityStandards: string[];
  customerPromise: string;
  communityImpact: string;
}

export const defaultCompanyProfile: CompanyProfile = {
  businessName: 'Gavran Heritage Poultry',
  tagline: 'Premium Native Poultry • Fresh • Healthy • Trusted',
  businessType: 'Premium Poultry Brand',
  industry: 'Poultry Farming, Fresh Poultry, Native Chicken, Online Poultry Ordering, Wholesale & Retail Supply',
  mobileNumber: '+91 9420272066',
  whatsappNumber: '+919420272066',
  emailAddress: 'gavranheritage@gmail.com',
  address: {
    street: 'Panbari (Utarpada)',
    area: 'Utarpada',
    postOffice: 'Post Talai',
    taluka: 'Tal. Dhadgaon',
    district: 'Dist. Nandurbar',
    state: 'Maharashtra',
    pinCode: '425414',
    country: 'India',
    fullAddress: 'Panbari (Utarpada), Post Talai, Tal. Dhadgaon, Dist. Nandurbar, Maharashtra - 425414, India',
  },
  mission: 'Build trust through premium-quality poultry, transparent business practices, exceptional customer service, and modern technology while creating sustainable opportunities for local communities.',
  vision: "To become India's most trusted premium native poultry brand by delivering quality products, embracing innovation, empowering communities, and providing a seamless digital ordering experience.",
  coreValues: [
    'Integrity',
    'Honesty',
    'Transparency',
    'Quality',
    'Freshness',
    'Customer First',
    'Innovation',
    'Community Development',
    'Sustainability',
    'Continuous Improvement',
  ],
  whyChooseUs: [
    { title: 'Premium Native Poultry', description: '100% authentic free-range indigenous breeds raised in natural hill environments.', icon: '🪶' },
    { title: 'Fresh Products', description: 'Farm-fresh processing ensuring peak nutritional value and superior taste.', icon: '🌿' },
    { title: 'Quality Checked', description: 'Strict biosecurity, veterinary inspections, and multi-stage freshness audits.', icon: '🛡️' },
    { title: 'Safe Packaging', description: 'Hygienic, eco-friendly temperature-controlled vacuum packaging.', icon: '📦' },
    { title: 'Fast Delivery', description: 'Same-day cold chain delivery to your doorstep with live GPS tracking.', icon: '🛵' },
    { title: 'Online Ordering', description: 'Intuitive web portal with instant cart management and order tracking.', icon: '💻' },
    { title: 'WhatsApp Ordering', description: 'Direct 1-click WhatsApp order confirmation and real-time status alerts.', icon: '📱' },
    { title: 'Secure Payments', description: 'Encrypted UPI, Cards, NetBanking, and Cash on Delivery options.', icon: '💳' },
    { title: 'Professional Support', description: 'Dedicated customer support line and instant WhatsApp assistant.', icon: '🎧' },
    { title: 'Trusted Brand', description: 'Empowering Adivasi farming communities through fair trade & transparent practices.', icon: '🤝' },
  ],
  founders: [
    {
      id: 'ceo',
      name: 'Naresh Gulabsing Vasave',
      designation: 'Founder & Chief Executive Officer (CEO)',
      photo: '/images/founder_naresh.jpg',
      bio: 'Visionary entrepreneur leading Gavran Heritage Poultry towards becoming India’s premier indigenous poultry ecosystem. Dedicated to connecting tribal poultry rearers directly with urban consumers through cutting-edge technology and sustainable farming practices.',
      quote: 'Building trust through uncompromised native quality, transparent business ethics, and empowering our indigenous Adivasi farming communities.',
      visionStatement: 'To build an integrated, technology-driven native poultry enterprise that guarantees farm-to-table freshness while championing tribal economic upliftment.',
      email: 'gavranheritage@gmail.com',
      phone: '+91 9420272066',
      messageHeading: 'A Message from Our Founder',
      message: 'Gavran Heritage Poultry was established with a singular mission: to bring back the authentic taste, rich nutrition, and purity of genuine free-range native chicken while creating direct economic growth for Adivasi farmers in Nandurbar. We pledge 100% transparency in our pricing, absolute hygiene in our processing, and relentless commitment to customer satisfaction.',
      socials: {
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
      },
    },
    {
      id: 'coo',
      name: 'Tushar Gulabsing Vasave',
      designation: 'Secretary & Chief Operating Officer (COO)',
      photo: '/images/coo_tushar.png',
      bio: 'Operations strategist driving day-to-day farm management, supply chain optimization, cold-chain logistics, and quality assurance. Ensures seamless order execution and rapid delivery across Maharashtra.',
      quote: 'Operational perfection, strict biosecurity, and prompt customer delivery are the non-negotiable pillars of our daily commitment.',
      visionStatement: 'To establish an efficient, zero-friction supply chain where every customer receives fresh native poultry within hours of order placement.',
      email: 'gavranheritage@gmail.com',
      phone: '+91 9420272066',
      messageHeading: 'Operations & Customer Commitment',
      message: 'Our operations team works tirelessly round-the-clock to manage flock health, biosecurity standards, automated order processing, and cold-chain dispatches. We monitor every order from the moment it is placed on our website or WhatsApp until it reaches your doorstep, ensuring unmatched freshness and reliability.',
      socials: {
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
      },
    },
  ],
  workingHours: 'Mon - Sun: 6:00 AM - 9:00 PM (WhatsApp Orders 24/7)',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Gavran+Heritage+Poultry+Farm,Panbari,Dhadgaon,Nandurbar&t=&z=15&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl: 'https://share.google/1xLFPtGIwBqiPl7pJ',
  whatsappQrCodeText: 'https://wa.me/919420272066?text=Hi%20Gavran%20Heritage%20Poultry,%20I%20want%20to%20place%20an%20order.',
  story: 'Rooted in the pristine hills of Dhadgaon, Nandurbar, Gavran Heritage Poultry started as a grass-roots initiative to preserve traditional indigenous poultry farming methods. Today, we stand as a premier community enterprise bridging rural Adivasi farmers with households, hotels, and restaurants demanding authentic native poultry.',
  qualityStandards: [
    '100% Free-Range & Herbal Fed Flocks',
    'Zero Growth Hormones or Synthetic Antibiotics',
    'Strict Veterinary Inspection & Biosecurity Protocols',
    'Temperature-Controlled Cold-Chain Logistics',
    'Hygienic Vacuum-Sealed Safe Packaging',
  ],
  customerPromise: 'We promise absolute freshness, honest weight measurement, prompt delivery, and 100% satisfaction on every single order.',
  communityImpact: 'Over 350+ indigenous Adivasi families empowered with fair prices, sustainable livelihood, and technical poultry farming support.',
};

export function getCompanyProfile(): CompanyProfile {
  if (typeof window === 'undefined') return defaultCompanyProfile;
  try {
    const saved = localStorage.getItem('gavran_company_profile');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    console.error('Failed to load company profile from localStorage', err);
  }
  return defaultCompanyProfile;
}

export function saveCompanyProfile(profile: CompanyProfile): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('gavran_company_profile', JSON.stringify(profile));
  } catch (err) {
    console.error('Failed to save company profile to localStorage', err);
  }
}
