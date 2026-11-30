export type PageId = 'home' | 'about' | 'menu' | 'services' | 'works' | 'contact';

export type MenuCategory =
  | 'Pyro & Flame'
  | 'Confetti & Floral'
  | 'Lasers'
  | 'Atmospherics';

export interface MenuEffectItem {
  number: string;
  id: string;
  title: string;
  category: MenuCategory;
  venue: string;
  spec: string;
  description: string;
  icon: string;
}

export interface DifferencePillar {
  number: string;
  title: string;
  metric: string;
  description: string;
  icon: string;
}

export interface EventFxService {
  id: string;
  category: 'Pyro & Flame' | 'Atmospherics' | 'Confetti & Floral';
  badge: string;
  overline: string;
  title: string;
  description: string;
  leftSpec: string;
  rightSpec: string;
  imageUrl: string;
  imageAlt: string;
  fxModuleLabel: string;
  idealFor: string;
}

export interface ArtistCredit {
  name: string;
  category: 'Bollywood & National' | 'Regional & Live Bands';
}

export interface VideoReelItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  venueTag: string;
  duration: string;
  videoUrl: string;
  posterUrl: string;
  fxLabel: string;
}

export const VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'reel-01',
    number: '01',
    title: 'Event SFX Show 01',
    subtitle: 'Live special-effects footage from the Event SFX stage.',
    venueTag: 'Live Show',
    duration: 'LOOP',
    videoUrl: '/videos/1.mp4',
    posterUrl: '',
    fxLabel: '01. Live Show',
  },
  {
    id: 'reel-02',
    number: '02',
    title: 'Event SFX Show 02',
    subtitle: 'Live special-effects footage from the Event SFX stage.',
    venueTag: 'Live Show',
    duration: 'LOOP',
    videoUrl: '/videos/2.mp4',
    posterUrl: '',
    fxLabel: '02. Live Show',
  },
  {
    id: 'reel-03',
    number: '03',
    title: 'Event SFX Show 03',
    subtitle: 'Live special-effects footage from the Event SFX stage.',
    venueTag: 'Live Show',
    duration: 'LOOP',
    videoUrl: '/videos/3.mp4',
    posterUrl: '',
    fxLabel: '03. Live Show',
  },
  {
    id: 'reel-04',
    number: '04',
    title: 'Event SFX Show 04',
    subtitle: 'Live special-effects footage from the Event SFX stage.',
    venueTag: 'Live Show',
    duration: 'LOOP',
    videoUrl: '/videos/4.mp4',
    posterUrl: '',
    fxLabel: '04. Live Show',
  },
  {
    id: 'reel-05',
    number: '05',
    title: 'Event SFX Show 05',
    subtitle: 'Live special-effects footage from the Event SFX stage.',
    venueTag: 'Live Show',
    duration: 'LOOP',
    videoUrl: '/videos/5.mp4',
    posterUrl: '',
    fxLabel: '05. Live Show',
  },
  {
    id: 'reel-06',
    number: '06',
    title: 'Event SFX Show 06',
    subtitle: 'Live special-effects footage from the Event SFX stage.',
    venueTag: 'Live Show',
    duration: 'LOOP',
    videoUrl: '/videos/6.mp4',
    posterUrl: '',
    fxLabel: '06. Live Show',
  },
  {
    id: 'reel-07',
    number: '07',
    title: 'Event SFX Show 07',
    subtitle: 'Live special-effects footage from the Event SFX stage.',
    venueTag: 'Live Show',
    duration: 'LOOP',
    videoUrl: '/videos/7.mp4',
    posterUrl: '',
    fxLabel: '07. Live Show',
  },
  {
    id: 'reel-08',
    number: '08',
    title: 'Event SFX Show 08',
    subtitle: 'Live special-effects footage from the Event SFX stage.',
    venueTag: 'Live Show',
    duration: 'LOOP',
    videoUrl: '/videos/8.mp4',
    posterUrl: '',
    fxLabel: '08. Live Show',
  },
];

export const EVENTFX_INFO = {
  brand: 'EVENT FX',
  subtitle: 'By Sandesh SFX',
  founder: 'Sandesh Padubidri',
  established: '5+ Years',
  address: 'Ground Floor, Anantha Towers, NH 66, Padubidri, Karnataka 574111, India',
  phonePrimary: '+91 87922 48494',
  phoneSecondary: '+91 74113 33494',
  hours: 'Mon – Sun: 9:00 AM – 11:00 PM',
  instagram: '@event_sfx',
  instagramUrl: 'https://www.instagram.com/event_sfx/',
  whatsappUrl: 'https://wa.me/918792248494',
  email: 'event.sfx0595@gmail.com',
};

export const MENU_EFFECTS: MenuEffectItem[] = [
  {
    number: '01',
    id: 'sparkular-show',
    title: 'Sparkular Show',
    category: 'Pyro & Flame',
    venue: 'Indoor & Outdoor',
    spec: 'Up to 5m Cold Spark',
    description:
      'Smoke-free, cool-to-touch titanium cold spark fountains synchronized for grand varmala entries, sangeet drops, and indoor concert stages.',
    icon: 'auto_awesome',
  },
  {
    number: '02',
    id: 'smoke-jet',
    title: 'Smoke Jet',
    category: 'Atmospherics',
    venue: 'Indoor & Outdoor',
    spec: '850 PSI CO2 Plume',
    description:
      'High-velocity cryogenic CO2 blasts erupting crisp vertical or angled white columns that vanish cleanly without leaving floor moisture.',
    icon: 'air',
  },
  {
    number: '03',
    id: 'flower-shower',
    title: 'Flower Shower',
    category: 'Confetti & Floral',
    venue: 'Indoor & Outdoor',
    spec: 'Overhead / Cannon Arc',
    description:
      'Synchronized fresh petal cascades and pneumatic floral showers timed for bridal walks, couple entries, and auspicious wedding moments.',
    icon: 'local_florist',
  },
  {
    number: '04',
    id: 'paper-shower',
    title: 'Paper Shower',
    category: 'Confetti & Floral',
    venue: 'Indoor & Outdoor',
    spec: '15 kg/min Continuous',
    description:
      'Sustained swirling clouds of slow-fall biodegradable tissue paper flooding dance floors, award ceremonies, and festival mainstages.',
    icon: 'celebration',
  },
  {
    number: '05',
    id: 'paper-gun',
    title: 'Paper Gun',
    category: 'Confetti & Floral',
    venue: 'Indoor & Outdoor',
    spec: '18m Instant Shot',
    description:
      'High-impact handheld and truss-mounted electric confetti launchers delivering precision single-beat bursts on stage climaxes.',
    icon: 'bolt',
  },
  {
    number: '06',
    id: 'ribbon-blast',
    title: 'Ribbon Blast',
    category: 'Confetti & Floral',
    venue: 'Indoor & Outdoor',
    spec: '25m Metallic Streamers',
    description:
      'Long metallic crimson, gold, and silver streamer ribbons soaring high over arena crowds and wedding mandaps with effortless cleanup.',
    icon: 'waves',
  },
  {
    number: '07',
    id: 'glitter-blast',
    title: 'Glitter Blast',
    category: 'Confetti & Floral',
    venue: 'Indoor & Outdoor',
    spec: 'High-Reflective Foil',
    description:
      'Dazzling high-shimmer metallic confetti bursts catching stage spotlights and camera flashes for unforgettable trophy and encore reveals.',
    icon: 'flare',
  },
  {
    number: '08',
    id: 'laser-show',
    title: 'Laser Show',
    category: 'Lasers',
    venue: 'Indoor & Outdoor',
    spec: '45 kpps RGB Beams',
    description:
      'Razor-sharp multi-color solid-state RGB laser fans, beam tunnels, and custom logo projections choreographed directly to live music.',
    icon: 'blur_on',
  },
  {
    number: '09',
    id: 'laser-dome',
    title: 'Laser Dome',
    category: 'Lasers',
    venue: 'Indoor & Open-Air',
    spec: '360° Overhead Canopy',
    description:
      'Immersive 360-degree overhead liquid-sky and geometric laser canopy enveloping the entire audience or sangeet dance floor.',
    icon: 'public',
  },
  {
    number: '10',
    id: 'low-fog',
    title: 'Low Fog',
    category: 'Atmospherics',
    venue: 'Indoor Ballroom & Stage',
    spec: '600 m² Ground Cloud',
    description:
      'Dense, floor-hugging chilled fog creating a floating cloud carpet for couple first dances, theatrical reveals, and concert ballads.',
    icon: 'cloud',
  },
  {
    number: '11',
    id: 'snow',
    title: 'Snow',
    category: 'Atmospherics',
    venue: 'Indoor & Outdoor',
    spec: 'Dry-Touch Flakes',
    description:
      'Quiet, realistic falling snow machines generating gentle winter flurries across wedding aisles, theme parties, and festive concerts.',
    icon: 'ac_unit',
  },
  {
    number: '12',
    id: 'flame-show',
    title: 'Flame Show',
    category: 'Pyro & Flame',
    venue: 'Outdoor / Large Stage',
    spec: 'Up to 30m Fire Plume',
    description:
      'DMX-controlled liquid flame projectors and multi-head fireball rigs delivering searing heat and beat-matched pyro spectacle.',
    icon: 'local_fire_department',
  },
];

export const DIFFERENCE_PILLARS: DifferencePillar[] = [
  {
    number: '01',
    title: 'Safety-First Pyro Engineering',
    metric: '100% Certified Protocol',
    description:
      'Indoor-safe cold spark machines, non-toxic low fog, dual emergency cutoffs, and strict clearance zones keep every artist, couple, and guest safe.',
    icon: 'verified_user',
  },
  {
    number: '02',
    title: 'Music & Choreography Precision',
    metric: '< 10 ms Cue Sync',
    description:
      'Every Sparkular hit, CO2 smoke blast, and flame burst is DMX-programmed to lock onto the exact beat, varmala exchange, or concert drop.',
    icon: 'graphic_eq',
  },
  {
    number: '03',
    title: 'Custom Show Design & End-to-End Crew',
    metric: 'Turnkey Rigging',
    description:
      'From venue walkthroughs and custom effect mixes to on-site operation and post-show wrap, our Padubidri technical team handles everything.',
    icon: 'engineering',
  },
  {
    number: '04',
    title: '5+ Years & 20+ Celebrity Acts',
    metric: '5+ Years Experience',
    description:
      'Chosen by India’s leading Bollywood icons, live bands, and luxury wedding planners for zero-failure execution across Karnataka and pan-India.',
    icon: 'workspace_premium',
  },
];

export const EVENTFX_SERVICES: EventFxService[] = [
  {
    id: 'sparkular-show',
    category: 'Pyro & Flame',
    badge: 'Cold Spark Fountains',
    overline: 'INDOOR & OUTDOOR SAFE',
    title: 'Sparkular Show',
    description:
      'Non-pyrotechnic cold spark fountains creating dazzling silver-gold cascades up to 5 meters. Zero smoke, cool to the touch, and synchronized to wedding entries and concert drops.',
    leftSpec: 'Smoke-Free Safe',
    rightSpec: 'DMX Triggered',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAy--sCdRMk_mRVEeSulZHbRjos_d1PvF2TGw2BPyuhWkRyvVJq8e26929uj8bd01_x8Eg6VQXdGlbDxcU0ivKC-ouglajrojtu470T_JBbT65UxnEZtRBvDuCv4PCK5-2cnDoY9jaJPh8v18xi-QQGmdhJarxE72D6bzRdpagcxgjynasQ-tByTmYcJrjhff6TBZ2eVNJIREPs9fqjy6T1065TdHbhRC_0Ur6TQ9N_',
    imageAlt: 'Cold sparkular fountain curtains illuminating performers on stage',
    fxModuleLabel: '01. Sparkular Show',
    idealFor: 'Varmala, Sangeet, Concert Climax',
  },
  {
    id: 'flame-show',
    category: 'Pyro & Flame',
    badge: 'Liquid & Gas Fire',
    overline: 'HIGH-IMPACT STAGE PYRO',
    title: 'Flame Show & Fire Jets',
    description:
      'High-output flame projectors and rapid-fire fireball heads engineered for outdoor concerts, festival mainstages, and dramatic rock & hip-hop headliner performances.',
    leftSpec: 'Instant Cut-Off',
    rightSpec: 'Beat-Matched Fire',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtFiBHVJvlfrrG1Asjr-0lQNSogWT4zDHiMub0CAGyIR1mxLj_WU7fu29zlnVbq0PEB3VbK1nx2AhlHAJT8v9OnuaRaa8bfIyIXmBybK1Vk-TKLgrei-nTw1Eocsnh2sMKK1ZEGtWqmznVvvx1iVf3iOtgCRd52LNthGa2Ltt-itNswx_W5IKV6u3qQ1H9J-99WCiHp5KsQfZZkyRXt4tRHymvWbCvPh9REWv99qXj',
    imageAlt: 'Stage flame jets shooting liquid fire pillars above an arena stage',
    fxModuleLabel: '12. Flame Show',
    idealFor: 'Stadium Concerts, Rock & EDM Fests',
  },
  {
    id: 'smoke-jet',
    category: 'Atmospherics',
    badge: 'Cryo CO2 Plumes',
    overline: 'HIGH-PRESSURE CO2',
    title: 'Smoke Jet & Cryo Blasts',
    description:
      'High-velocity CO2 cryogenic jets and handheld cryo guns firing crisp white smoke columns that vanish within seconds—leaving zero moisture or residue on stage decks.',
    leftSpec: '850 PSI Valve',
    rightSpec: 'Zero Residue',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD2Q13fW563kMtH0pXkT26dwoEnQqYPqX4qScmrMXlk0-d3UDjAQxFAmfQIA3I-6Pyp67HICoLbE_mVN5tmtgsBSku_OJUzBYs9BYEaVAzaUX6DrgAKYWCTfoaVl3aXlsI4lAGXH9p7RyvCxc11enHsDPEh0DmNrzZBfmmZCGw-R0m4kjnukmbhWMYVr2ngT3fjUUewJzXwYtKGb0f72Fm27Q2fJp04tv27gmQ89-mg',
    imageAlt: 'High-pressure cryogenic smoke jet columns lit with stage lighting',
    fxModuleLabel: '02. Smoke Jet',
    idealFor: 'DJ Drops, Club Nights, Live Concerts',
  },
  {
    id: 'laser-show-dome',
    category: 'Pyro & Flame',
    badge: 'Laser Dome & Beams',
    overline: 'HIGH-POWER RGB OPTICS',
    title: 'Laser Show & Laser Dome',
    description:
      'Razor-sharp multi-color RGB laser choreography, aerial sky-beams, and immersive 360° laser domes mapped cleanly to live music and countdown reveals.',
    leftSpec: '45 kpps Scanners',
    rightSpec: '360° Dome Mapping',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuARgsU-1YJZ0ajw-3fgOP1W4kHzKrQpsaIwDHPGXXdWU-iHim7clkfzVll_lhrtgoCOqRc3MiF8QpU-mbwYiBS-sIsDm12K6164srYXZqnoLwEmwNplXIhIMqduzK8OAqvbz0MjWYSSiA-psq8ujd85iSYM9jlvYqEdpHZ2R9LZe7cmqT2gThEVBHOIBRiKRqF9y5hOl1hOFQxJCwjnBJKKXfjkRbKbg7_qtY_e8FoR',
    imageAlt: 'High-power RGB arena laser beams cutting through concert haze',
    fxModuleLabel: '08. Laser Show',
    idealFor: 'Corporate Launches, EDM & Arena Shows',
  },
  {
    id: 'low-fog-snow',
    category: 'Atmospherics',
    badge: 'Dry-Ice Cloud & Snow',
    overline: 'THEATRICAL ATMOSPHERE',
    title: 'Low Fog & Snow Effects',
    description:
      'Dense, ankle-hugging white low fog clouds for dreamy couple dances and stage reveals, paired with realistic silent snow-fall rigs for winter and fairytale themes.',
    leftSpec: 'Floor-Hugging',
    rightSpec: 'Sensor Safe',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDovfb2o5q-NZFrV0YcVN-QaZO2ayJgv0BwaA56_tqdBf16HRDks7oX-rRw8vJ5qEeYKOg8RhX_NzuTd07a6jZ-BhXnmxocF_ka3QExBf4-6O7cDPKkj-5ulyQIJ_DIvY1E0FQIGLYlSUDzFtr5YyD2p6FEYaTUGzPO4hzjCWHLcrXnj4SZt7nWqwEUsznQL-hiDArzJZSfuLwlnbNawcai9KYVPnp78N2908NxgEvf',
    imageAlt: 'Thick low-lying white theatrical fog rolling smoothly across stage floor',
    fxModuleLabel: '10. Low Fog',
    idealFor: 'First Dance, Bridal Entry, Theater',
  },
  {
    id: 'confetti-flower-blast',
    category: 'Confetti & Floral',
    badge: 'Paper, Ribbon & Petals',
    overline: 'CELEBRATION LAUNCHERS',
    title: 'Flower Shower, Paper Gun & Glitter Blast',
    description:
      'Synchronized fresh flower showers, jumbo electric paper showers, handheld paper guns, metallic ribbon blasts, and high-altitude glitter bursts for unforgettable finales.',
    leftSpec: '25M Skyward Arc',
    rightSpec: 'Eco Paper & Petals',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD33aEZjEN5vlRb2meiiI9SQX0sqaGLda3OWpYiUW4r7veCUtpvlUCGDKgHdxJW_fQD0j0r-zfT1NkYAvxkFr2xjQfFJ2p5vRMdgGH-Cait9uRLzmjz4oZpIryyg3ayDbrGVuSpWdWY8STV1cB-Ee0TLCJgqNdKGsvaBPsJROM7K8feFR8BWRS3uW15f3siGSzezC65CMeUdVQqWT6GmDDylFzQUlA8e1bzgtyhX03M',
    imageAlt: 'Massive celebration confetti and streamer blast over cheering crowd',
    fxModuleLabel: '03. Flower Shower',
    idealFor: 'Weddings, Award Ceremonies, Encores',
  },
];

export const ARTIST_ROSTER: ArtistCredit[] = [
  { name: 'Shah Rukh Khan', category: 'Bollywood & National' },
  { name: 'Sonu Nigam', category: 'Bollywood & National' },
  { name: 'Shreya Ghoshal', category: 'Bollywood & National' },
  { name: 'Neha Kakkar', category: 'Bollywood & National' },
  { name: 'Armaan Malik', category: 'Bollywood & National' },
  { name: 'Javed Ali', category: 'Bollywood & National' },
  { name: 'Mohit Chauhan', category: 'Bollywood & National' },
  { name: 'Raftaar', category: 'Bollywood & National' },
  { name: 'Shilpa Rao', category: 'Bollywood & National' },
  { name: 'Shaan', category: 'Bollywood & National' },
  { name: 'Jonita Gandhi', category: 'Bollywood & National' },
  { name: 'Seedhe Maut', category: 'Bollywood & National' },
  { name: 'Sudeep', category: 'Regional & Live Bands' },
  { name: 'Rakshit Shetty', category: 'Regional & Live Bands' },
  { name: 'Vijay Prakash', category: 'Regional & Live Bands' },
  { name: 'Thaikkudam Bridge', category: 'Regional & Live Bands' },
  { name: 'Masala Coffee', category: 'Regional & Live Bands' },
  { name: 'Raghu Dixit', category: 'Regional & Live Bands' },
];
