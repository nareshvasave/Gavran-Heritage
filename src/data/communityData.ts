export interface ImpactStat {
  number: string;
  label: string;
  labelMr: string;
  desc: string;
  descMr: string;
}

export interface Story {
  id: string;
  title: string;
  titleMr: string;
  category: string;
  categoryMr: string;
  author: string;
  authorRole: string;
  authorRoleMr: string;
  summary: string;
  summaryMr: string;
  image: string;
}

export interface Recipe {
  id: string;
  title: string;
  titleMr: string;
  prepTime: string;
  servings: string;
  difficulty: string;
  description: string;
  descriptionMr: string;
  ingredients: string[];
  ingredientsMr: string[];
  image: string;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  nameMr: string;
  producer: string;
  producerMr: string;
  price: number;
  unit: string;
  category: string;
  image: string;
}

export const impactStats: ImpactStat[] = [
  {
    number: "5,000+",
    label: "Families Connected",
    labelMr: "जोडलेली कुटुंबे",
    desc: "Empowered through direct fair-trade poultry supply.",
    descMr: "थेट रास्त भाव आणि समृद्धीद्वारे जोडलेली कुटुंबे.",
  },
  {
    number: "250+",
    label: "Local Jobs Created",
    labelMr: "स्थानिक रोजगार निर्माण",
    desc: "Youth entrepreneurs and farm handlers employed.",
    descMr: "युवा उद्योजक आणि शेतकरी बंधूंना रोजगार.",
  },
  {
    number: "85+",
    label: "Women SHGs Empowered",
    labelMr: "सक्षम महिला बचत गट",
    desc: "Women-led self help groups managing retail nodes.",
    descMr: "महिला बचत गटांच्या नेतृत्वाखालील विक्री केंद्र.",
  },
  {
    number: "120+",
    label: "Villages Served",
    labelMr: "सेवा दिलेली गावे",
    desc: "Dependable weekly supply of pure native stock.",
    descMr: "दर आठवड्याला अस्सल गावरान पक्ष्यांचा खात्रीशीर पुरवठा.",
  },
];

export const communityStories: Story[] = [
  {
    id: 'story-1',
    title: "Women's SHG Leading Retail Distribution",
    titleMr: "महिला बचत गटाची यशस्वी पोल्ट्री वितरण गाथा",
    category: "Women Empowerment",
    categoryMr: "महिला सक्षमीकरण",
    author: "Sunita Vasave & Group",
    authorRole: "Jeevandeep Women SHG Leader",
    authorRoleMr: "जीवनदीप महिला बचत गट प्रमुख",
    summary: "How 12 women united to establish a self-sustaining retail poultry hub, serving over 400 households weekly with guaranteed fair incomes.",
    summaryMr: "१२ महिलांनी एकत्र येऊन उभारले स्वयंपूर्ण विक्री केंद्र, दर आठवड्याला ४०० पेक्षा जास्त कुटुंबांना अस्सल गावरान पक्षी पुरवठा.",
    image: "/images/founder_naru.png",
  },
  {
    id: 'story-2',
    title: "Youth Entrepreneurship in Rural Supply Chains",
    titleMr: "ग्रामीण पुरवठा साखळीत युवा उद्योजकता",
    category: "Youth Employment",
    categoryMr: "युवा रोजगार",
    author: "Ramesh Padvi",
    authorRole: "Logistics Partner & Ambassador",
    authorRoleMr: "वाहतूक भागीदार आणि ॲम्बेसेडर",
    summary: "Ramesh built a modern ventilated transport unit, creating steady livelihoods for 8 local youths while maintaining 100% bird welfare.",
    summaryMr: "रमेश यांनी सुरक्षित हवेशीर वाहतूक केंद्र उभारून ८ स्थानिक तरुणांना सन्मानजनक रोजगार मिळवून दिला.",
    image: "/images/transport_vehicle.png",
  },
];

export const traditionalRecipes: Recipe[] = [
  {
    id: 'rec-1',
    title: "Traditional Adivasi Kala Masala Chicken Curry",
    titleMr: "पारंपरिक आदिवासी काळा मसाला गावरान चिकण",
    prepTime: "45 Mins",
    servings: "4 - 5 People",
    difficulty: "Authentic Medium",
    description: "Rich, slow-cooked native chicken curry prepared with roasted spices, dry coconut, and hand-ground black gravy.",
    descriptionMr: "भाजलेले मसाले, सुके खोबरे आणि हाताने वाटलेल्या काळ्या मसाल्यामध्ये संथ आचेवर शिजवलेला अस्सल गावरान बेत.",
    ingredients: [
      "1.2 kg Fresh Native Chicken (Curry Cut)",
      "3 tbsp Roasted Hand-Ground Kala Masala",
      "2 Large Onions (Roasted & Pasted)",
      "1 cup Fresh Coconut (Golden Roasted)",
      "Fresh Cilantro & Mustard Oil"
    ],
    ingredientsMr: [
      "१.२ किलो ताजी कापलेली गावरान कोंबडी",
      "३ चमचे भाजलेला काळा मसाला",
      "२ मोठे कांदे (भाजून वाटलेले)",
      "१ कप सुके खोबरे (लालसर भाजलेले)",
      "ताजी कोथिंबीर व मोहरीचे तेल"
    ],
    image: "/images/gourmet_dish.png",
  },
  {
    id: 'rec-2',
    title: "Pasture-Roasted Spiced Native Feast",
    titleMr: "गावरान स्पेशल रोस्टेड चिकन",
    prepTime: "50 Mins",
    servings: "3 - 4 People",
    difficulty: "Easy Traditional",
    description: "Marinated whole native chicken roasted with turmeric, garlic, green chilies, and cold-pressed oil.",
    descriptionMr: "हळद, लसूण, हिरवी मिरची आणि शुद्ध तेलात मॅरीनेट करून भाजलेला चवदार गावरान रोस्ट.",
    ingredients: [
      "1 Whole Dressed Native Chicken",
      "Freshly Crushed Ginger-Garlic Paste",
      "Organic Wild Turmeric & Red Chili",
      "Lemon Juice & Sea Salt"
    ],
    ingredientsMr: [
      "१ पूर्ण ताजी गावरान कोंबडी",
      "ताजे आले-लसूण वाटण",
      "सेंद्रिय रान हळद व लाल तिखट",
      "लिंबू रस व मीठ"
    ],
    image: "/images/gavran_hen.png",
  },
];

export const marketplaceItems: MarketplaceItem[] = [
  {
    id: 'mkt-1',
    name: 'Wild Forest Honey (Pure Organic)',
    nameMr: 'शुद्ध रान मध (सेंद्रिय)',
    producer: 'Adivasi Forest Collective',
    producerMr: 'आदिवासी अरण्य संकलन',
    price: 380,
    unit: '500g Jar',
    category: 'Forest Produce',
    image: '/images/hero_farm.png',
  },
  {
    id: 'mkt-2',
    name: 'Organic Wild Turmeric Powder (Ran Halad)',
    nameMr: 'सेंद्रिय रान हळद पावडर',
    producer: "Women's SHG Farmers",
    producerMr: 'महिला बचत गट शेतकरी',
    price: 160,
    unit: '250g Pack',
    category: 'Spices',
    image: '/images/gourmet_dish.png',
  },
  {
    id: 'mkt-3',
    name: 'Indigenous Finger Millet (Nagli / Ragi)',
    nameMr: 'अस्सल नागली (नाचणी)',
    producer: 'Native Seed Preservation Group',
    producerMr: 'देशी बियाणे संवर्धन गट',
    price: 120,
    unit: '1 kg Pack',
    category: 'Millets',
    image: '/images/hero_farm.png',
  },
];
