import {
  Activity,
  Briefcase,
  Building2,
  CarFront,
  Eye,
  Gauge,
  Headset,
  MapPin,
  PlugZap,
  ScanLine,
  ShieldCheck,
  Target,
  Truck,
  Wallet,
  Zap,
} from '@lucide/vue'

import acImage from '@/assets/images/ac.webp'
import dcImage from '@/assets/images/dc-fast.webp'
import ultraImage from '@/assets/images/ultra-fast.webp'
import businessImage from '@/assets/images/business.webp'
import fleetImage from '@/assets/images/fleet.webp'
import commercialImage from '@/assets/images/commercial.webp'

export const about = {
  intro:
    'Ampora designs, builds and operates public EV charging infrastructure. Since opening our first six-bay hub in Bengaluru in 2019, we have grown into a nationwide network that drivers rely on for daily commutes and long highway trips.',
  detail:
    'Every site is monitored around the clock by our own operations team, and every kilowatt-hour we deliver is matched with renewable energy.',
  pillars: [
    {
      icon: Target,
      title: 'Our Mission',
      text: 'Make charging an electric vehicle as simple, dependable and affordable as parking one.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      text: 'A country where no driver is ever more than ten minutes from a clean, fast charge.',
    },
  ],
  stats: [
    { value: 7, suffix: '+', label: 'Years in operation' },
    { value: 100, suffix: '%', label: 'Renewable energy' },
    { value: 420, suffix: '+', label: 'Team members' },
  ],
}

export const solutions = [
  {
    id: 'ac',
    icon: PlugZap,
    name: 'AC Charging',
    tier: 'Everyday',
    power: 22,
    powerLabel: '7.4 – 22 kW',
    description: 'Economical charging while your car is parked at work, at home or at the mall.',
    image: acImage,
    focus: '85% 50%',
    alt: 'White electric SUV connected to an AC charging post',
    specs: [
      { label: 'Typical session', value: '3–6 hrs' },
      { label: 'Range per hour', value: '~100 km' },
      { label: 'Price from', value: '₹14/kWh' },
    ],
    features: ['Type 2 connector', 'Scheduled off-peak charging', 'Ideal for workplaces and residences'],
  },
  {
    id: 'dc',
    icon: Zap,
    name: 'DC Fast Charging',
    tier: 'Most popular',
    featured: true,
    power: 120,
    powerLabel: '60 – 120 kW',
    description: 'Quick top-ups across the city. Add most of your range in the time it takes to grab lunch.',
    image: dcImage,
    focus: '60% 70%',
    alt: 'Electric car charging at a row of DC fast chargers',
    specs: [
      { label: '20–80% charge', value: '35 min' },
      { label: 'Range added', value: '~250 km' },
      { label: 'Price from', value: '₹19/kWh' },
    ],
    features: ['CCS2 and CHAdeMO connectors', 'Dual-gun dynamic load sharing', 'Reserve a bay in the app'],
  },
  {
    id: 'ultra',
    icon: Gauge,
    name: 'Ultra-Fast Charging',
    tier: 'Highway',
    power: 350,
    powerLabel: '240 – 350 kW',
    description: 'High-power hubs on major corridors, built to keep long-distance journeys moving.',
    image: ultraImage,
    focus: '30% 35%',
    alt: 'High-power ultra-fast charger outside a glass building',
    specs: [
      { label: '20–80% charge', value: '18 min' },
      { label: 'Range added', value: '~300 km' },
      { label: 'Price from', value: '₹23/kWh' },
    ],
    features: ['Liquid-cooled 800V cables', 'Plug & Charge authentication', 'Lounges, cafés and restrooms'],
  },
]

export const steps = [
  {
    icon: MapPin,
    title: 'Locate a station',
    text: 'Search by area or route and see live availability, charger speed and pricing before you set off.',
    meta: 'Live availability',
  },
  {
    icon: PlugZap,
    title: 'Plug in',
    text: 'Park in any open bay and connect the cable. The charger checks your vehicle and secures the connection.',
    meta: 'Under 30 seconds',
  },
  {
    icon: ScanLine,
    title: 'Start charging',
    text: 'Scan the QR code, tap your RFID card or pay by card. Follow your session live from your phone.',
    meta: 'App, RFID or card',
  },
  {
    icon: CarFront,
    title: 'Drive away',
    text: 'Get notified when you are ready. Unplug, and your receipt arrives in your inbox automatically.',
    meta: 'Automatic billing',
  },
]

export const benefits = [
  {
    icon: Zap,
    title: 'Fast charging',
    text: 'Up to 350 kW per bay, so a highway stop fits inside a coffee break.',
    stat: '350 kW',
    statLabel: 'Peak output',
    featured: true,
  },
  {
    icon: Activity,
    title: 'Reliable infrastructure',
    text: 'Remote diagnostics fix most faults in minutes, and field engineers reach sites within four hours.',
    stat: '99.2%',
    statLabel: 'Network uptime',
  },
  {
    icon: Wallet,
    title: 'Affordable pricing',
    text: 'Clear per-kWh rates shown upfront. No connection fees, no hidden charges and no lock-in.',
    stat: '₹14',
    statLabel: 'Per kWh, from',
  },
  {
    icon: ShieldCheck,
    title: 'Safety first',
    text: 'Certified hardware with surge, leakage and over-temperature protection at well-lit, CCTV-monitored sites.',
    stat: 'IEC 61851',
    statLabel: 'Certified hardware',
  },
  {
    icon: Headset,
    title: '24/7 support',
    text: 'Talk to a real person any time of day, by phone or in-app chat, in six languages.',
    stat: '< 45 sec',
    statLabel: 'Average answer time',
  },
]

export const stats = [
  { value: 1250, suffix: '+', label: 'Charging stations', note: '180 added this year' },
  { value: 85, suffix: '', label: 'Cities covered', note: 'Across 16 states' },
  { value: 4.8, decimals: 1, suffix: 'M+', label: 'Charging sessions', note: 'Completed to date' },
  { value: 98, suffix: '%', label: 'Customer satisfaction', note: 'From 60,000+ ratings' },
]

export const partnerships = [
  {
    id: 'business',
    icon: Briefcase,
    label: 'Businesses',
    title: 'Workplace charging your team will thank you for',
    text: 'Give employees and visitors dependable charging without adding work for your facilities team. We handle installation, access control and maintenance.',
    image: businessImage,
    alt: 'Employee plugging in an electric car in an office car park',
    points: ['Employee access and usage policies', 'Smart load balancing within your sanctioned load', 'ESG-ready energy and emissions reports'],
    metric: { value: '6 weeks', label: 'Average time from survey to go-live' },
    topic: 'Workplace charging',
  },
  {
    id: 'fleet',
    icon: Truck,
    label: 'Fleet Operators',
    title: 'Keep every vehicle in your fleet on the road',
    text: 'Depot charging and network access under one account. Schedule charging around shifts and off-peak tariffs to lower your cost per kilometre.',
    image: fleetImage,
    alt: 'Electric delivery van parked outside a commercial building',
    points: ['Central dashboard for every driver and vehicle', 'One consolidated monthly invoice', 'Priority bays and volume pricing'],
    metric: { value: '32%', label: 'Lower energy cost with scheduled charging' },
    topic: 'Fleet charging',
  },
  {
    id: 'commercial',
    icon: Building2,
    label: 'Commercial Properties',
    title: 'Turn parking spaces into a revenue stream',
    text: 'Malls, hotels and retail parks attract higher-spending visitors who stay longer. Choose a fully funded model or own the hardware yourself.',
    image: commercialImage,
    alt: 'Aerial view of a large car park covered by solar canopies',
    points: ['Zero upfront cost on revenue-share plans', 'Listed in the Ampora app from day one', 'Solar canopy and battery storage options'],
    metric: { value: '2.1x', label: 'Longer dwell time for EV visitors' },
    topic: 'Commercial property',
  },
]

export const partners = ['Northline Logistics', 'Meridian Malls', 'Kaveri Cabs', 'Halcyon Hotels', 'Orbit Tech Parks', 'Sundara Retail', 'Bluepeak Foods']

export const testimonials = [
  {
    quote: 'I drive Bengaluru to Chennai twice a month. One 25-minute stop at the Krishnagiri hub is all I need, and I have never once arrived to find a charger out of order.',
    name: 'Ananya Rao',
    role: 'Product designer',
    vehicle: 'Hyundai Ioniq 5',
    rating: 5,
    featured: true,
  },
  {
    quote: 'Moving 140 delivery vans to electric felt risky. Ampora planned the depot around our shifts and cut our per-kilometre cost in the first quarter.',
    name: 'Rohit Menon',
    role: 'Head of Operations, Northline Logistics',
    vehicle: '140-van fleet',
    rating: 5,
  },
  {
    quote: 'The app shows exactly which bays are free. I plug in at the office, forget about it and drive home full.',
    name: 'Sneha Kulkarni',
    role: 'Architect',
    vehicle: 'Tata Nexon EV',
    rating: 5,
  },
  {
    quote: 'Our chargers paid for themselves in footfall. Weekend visitors now plan their trip around charging here.',
    name: 'Vikram Shah',
    role: 'Leasing Director, Meridian Malls',
    vehicle: '24-bay site',
    rating: 5,
  },
  {
    quote: 'A session would not start at 1 am. Support picked up in seconds and had me charging remotely within two minutes.',
    name: 'Imran Qureshi',
    role: 'Cab partner',
    vehicle: 'MG ZS EV',
    rating: 5,
  },
  {
    quote: 'Transparent pricing is what won me over. The estimate in the app matches my receipt every single time.',
    name: 'Priya Nair',
    role: 'Doctor',
    vehicle: 'BYD Atto 3',
    rating: 4,
  },
]

export const faqs = [
  {
    q: 'Will my electric vehicle work with Ampora chargers?',
    a: 'Almost certainly. Our DC chargers support CCS2, the standard used by nearly every electric car sold in India, and many sites also offer CHAdeMO. AC chargers use the Type 2 connector. Add your car in the app to see only compatible stations.',
  },
  {
    q: 'How much does it cost to charge?',
    a: 'You pay per kilowatt-hour: from ₹14 on AC, ₹19 on DC fast and ₹23 on ultra-fast chargers. The exact rate is shown before you start. Ampora Plus members save 15% on every session.',
  },
  {
    q: 'Do I need the app to start a session?',
    a: 'No. You can scan the QR code on the charger to pay through a web page, tap an RFID card, or use a contactless bank card at DC and ultra-fast sites. The app adds reservations, live tracking and receipts.',
  },
  {
    q: 'How long does a full charge take?',
    a: 'It depends on your battery and the charger. Going from 20% to 80% typically takes about 18 minutes on an ultra-fast charger and 35 minutes on DC fast. AC charging is best for stays of three hours or more.',
  },
  {
    q: 'Is frequent fast charging safe for my battery?',
    a: 'Yes. Your car and our charger communicate continuously, and the car always decides how much power it accepts. Charging slows automatically as the battery fills to protect its long-term health.',
  },
  {
    q: 'Can I host an Ampora station at my property?',
    a: 'Yes. We work with offices, malls, hotels, highway restaurants and fleet depots. Send us an enquiry and our partnerships team will arrange a free site assessment within five working days.',
  },
]

export const enquiryTopics = [
  'General enquiry',
  'AC Charging',
  'DC Fast Charging',
  'Ultra-Fast Charging',
  'Workplace charging',
  'Fleet charging',
  'Commercial property',
  'Driver support',
]

export const heroHighlights = [
  { value: '1,250+', label: 'Stations live' },
  { value: '18 min', label: '20–80% charge' },
  { value: '99.2%', label: 'Network uptime' },
]
