export const COMPANY = {
  name: 'MM Voltech Pvt. Ltd.',
  tagline: 'Powering India with Quality & Trust',
  description:
    'Leading manufacturer and supplier of premium electrical products including cables, wires, switchgears, MCBs, distribution panels, and LED lighting solutions.',
  phone: '+91 98765 43210',
  email: 'info@mmvoltech.com',
  whatsapp: '919876543210',
  address: '123, Industrial Area, Phase-II, New Delhi - 110020, India',
  mapUrl: 'https://maps.google.com/?q=28.6139,77.2090',
  businessHours: 'Mon - Sat: 9:00 AM - 6:00 PM',
  founded: 1998,
  social: {
    facebook: '#',
    twitter: '#',
    linkedin: '#',
    instagram: '#',
    youtube: '#',
  },
};

export const STATS = [
  { value: 25, suffix: '+', label: 'Years Experience' },
  { value: 5000, suffix: '+', label: 'Products Delivered' },
  { value: 1200, suffix: '+', label: 'Happy Clients' },
  { value: 15, suffix: '+', label: 'States Covered' },
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
];

export const PRODUCT_CATEGORIES = [
  {
    slug: 'cables-wires',
    name: 'Cables & Wires',
    description: 'High-quality copper and aluminium cables for residential, commercial, and industrial use.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop',
    features: ['ISI Certified', 'Fire Retardant', 'Multi-strand & Single-strand', 'Various gauge options'],
    products: [
      { name: 'House Wiring Cable (FR)', spec: '1.0 sq mm - 6.0 sq mm' },
      { name: 'Armoured Cable', spec: '3 Core, 4 Core variants' },
      { name: 'Flexible Cable', spec: 'Multi-strand, PVC insulated' },
      { name: 'Submersible Cable', spec: '3 Core flat, for pumps' },
    ],
  },
  {
    slug: 'switchgears',
    name: 'Switchgears',
    description: 'Premium MCBs, RCCBs, isolators, and distribution boards for complete circuit protection.',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&h=400&fit=crop',
    features: ['BIS Approved', 'High Breaking Capacity', 'DIN Rail Mounting', 'Wide range of ratings'],
    products: [
      { name: 'MCB (Miniature Circuit Breaker)', spec: '6A - 63A, SP/DP/TP/FP' },
      { name: 'RCCB', spec: '25A - 63A, 30mA/100mA' },
      { name: 'Isolator', spec: '40A - 125A' },
      { name: 'Changeover Switch', spec: '63A - 200A' },
    ],
  },
  {
    slug: 'distribution-panels',
    name: 'Distribution Panels',
    description: 'Custom and standard distribution boards, panel boards, and bus bar chambers.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&h=400&fit=crop',
    features: ['Powder Coated Finish', 'IP65 Rated Options', 'Custom Configurations', 'CPRI Tested'],
    products: [
      { name: 'SPN Distribution Board', spec: '4 Way - 16 Way' },
      { name: 'TPN Distribution Board', spec: '4 Way - 12 Way' },
      { name: 'Bus Bar Chamber', spec: 'Up to 4000A' },
      { name: 'Motor Control Center', spec: 'Customized' },
    ],
  },
  {
    slug: 'led-lighting',
    name: 'LED Lighting',
    description: 'Energy-efficient LED panels, downlights, floodlights, and street lights.',
    image: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=600&h=400&fit=crop',
    features: ['BEE Star Rated', 'Long Lifespan (50,000 hrs)', 'High CRI > 80', 'Surge Protection'],
    products: [
      { name: 'LED Panel Light', spec: '6W - 72W, Square/Round' },
      { name: 'LED Downlight', spec: '3W - 24W' },
      { name: 'LED Floodlight', spec: '10W - 300W' },
      { name: 'LED Street Light', spec: '20W - 200W' },
    ],
  },
  {
    slug: 'industrial-switches',
    name: 'Industrial Switches & Sockets',
    description: 'Heavy-duty switches, sockets, plugs, and connectors for industrial applications.',
    image: 'https://images.unsplash.com/photo-1590959651373-a3db0f38a961?w=600&h=400&fit=crop',
    features: ['IP44/IP67 Protection', 'UV Resistant Body', 'High Current Ratings', 'Interlocked Variants'],
    products: [
      { name: 'Industrial Plug & Socket', spec: '16A - 125A' },
      { name: 'Rotary Switch', spec: '20A - 63A' },
      { name: 'Limit Switch', spec: 'Various actuation types' },
      { name: 'Push Button Station', spec: 'Single/Multi button' },
    ],
  },
  {
    slug: 'conduits-accessories',
    name: 'Conduits & Accessories',
    description: 'PVC conduits, flexible conduits, junction boxes, and cable management systems.',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop',
    features: ['Self-extinguishing', 'UV Stabilized', 'ISI Marked', 'Easy Installation'],
    products: [
      { name: 'PVC Conduit Pipe', spec: '20mm - 50mm' },
      { name: 'Flexible Conduit', spec: 'PVC & Metal options' },
      { name: 'Junction Box', spec: 'Various sizes, IP rated' },
      { name: 'Cable Tray', spec: 'Perforated & Ladder type' },
    ],
  },
];

export const SERVICES = [
  {
    title: 'Electrical Contracting',
    description: 'Complete electrical contracting services for residential, commercial, and industrial projects. From design to execution.',
    icon: 'Zap',
  },
  {
    title: 'Installation & Commissioning',
    description: 'Professional installation and commissioning of electrical systems, panels, transformers, and industrial equipment.',
    icon: 'Wrench',
  },
  {
    title: 'Maintenance & AMC',
    description: 'Annual maintenance contracts and scheduled preventive maintenance for all electrical systems and equipment.',
    icon: 'Shield',
  },
  {
    title: 'Energy Audit & Consultation',
    description: 'Comprehensive energy audits and consultation for optimizing power consumption and reducing electricity costs.',
    icon: 'BarChart3',
  },
  {
    title: 'Testing & Certification',
    description: 'Electrical testing services including insulation resistance, earth resistance, and relay testing with certification.',
    icon: 'ClipboardCheck',
  },
  {
    title: 'Custom Panel Manufacturing',
    description: 'Design and manufacture of custom electrical panels including MCC, PCC, APFC panels as per specifications.',
    icon: 'Settings',
  },
];

export const CERTIFICATIONS = [
  'ISI Certified (BIS)',
  'ISO 9001:2015',
  'ISO 14001:2015',
  'CPRI Tested',
  'BEE Star Rated',
  'NABL Accredited Testing',
];

export const CLIENTS = [
  'Tata Projects',
  'L&T Construction',
  'Godrej Properties',
  'DLF Limited',
  'Prestige Group',
  'Shapoorji Pallonji',
  'NBCC',
  'CPWD',
];

export const TESTIMONIALS = [
  {
    name: 'Rajesh Kumar',
    role: 'Project Manager, Tata Projects',
    content: 'MM Voltech has been our trusted supplier for over 5 years. Their product quality and timely delivery are exceptional.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Procurement Head, DLF Limited',
    content: 'We rely on MM Voltech for all our residential project wiring needs. Consistent quality and competitive pricing.',
    rating: 5,
  },
  {
    name: 'Anil Verma',
    role: 'Electrical Contractor',
    content: 'The MCBs and distribution panels from MM Voltech are top-notch. Never had a single failure in 3 years of use.',
    rating: 5,
  },
  {
    name: 'Sunita Patel',
    role: 'Facility Manager, Godrej Properties',
    content: 'Their LED lighting solutions have helped us reduce energy costs by 40%. Excellent after-sales support too.',
    rating: 4,
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Quality Certified',
    description: 'All products are ISI/BIS certified with rigorous quality control at every stage of manufacturing.',
    icon: 'BadgeCheck',
  },
  {
    title: 'Pan-India Delivery',
    description: 'Fast and reliable delivery across 15+ states with our extensive distribution network.',
    icon: 'Truck',
  },
  {
    title: '25+ Years Experience',
    description: 'Decades of expertise in the electrical industry serving residential, commercial, and industrial clients.',
    icon: 'Award',
  },
  {
    title: 'Competitive Pricing',
    description: 'Best-in-class products at manufacturer-direct pricing without compromising on quality.',
    icon: 'IndianRupee',
  },
];

export const TEAM = [
  {
    name: 'Mr. Vikram Singh',
    role: 'Managing Director',
    description: '30+ years in the electrical industry. Founded MM Voltech with a vision of quality-first manufacturing.',
  },
  {
    name: 'Mrs. Anita Singh',
    role: 'Director - Operations',
    description: 'Oversees manufacturing operations and supply chain. Ensures on-time delivery across India.',
  },
  {
    name: 'Mr. Rahul Mehta',
    role: 'Head - Technical',
    description: 'Leads R&D and product development. Ensures all products meet international quality standards.',
  },
];

