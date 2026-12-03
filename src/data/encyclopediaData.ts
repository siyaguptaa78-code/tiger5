import { EncyclopediaSection, FAQItem } from '../types/tiger';

export const ENCYCLOPEDIA_SECTIONS: EncyclopediaSection[] = [
  {
    id: 'anatomy',
    title: 'Anatomy, Stripes & Superpowers',
    subtitle: 'Built as nature’s ultimate apex feline',
    icon: 'Zap',
    highlights: [
      { label: 'Stripe Uniqueness', value: '100% Unique (Skin + Fur)' },
      { label: 'Canine Length', value: 'Up to 7.6 cm (3 inches)' },
      { label: 'Night Vision', value: '6× better than humans' },
      { label: 'Vertical Leap', value: 'Up to 5 meters (16 ft)' },
    ],
    content: [
      'A tiger’s stripes aren’t just in its fur—they are pigmented directly into its skin! Even if shaved, a tiger would retain its exact stripe pattern.',
      'White spots on the backs of a tiger’s ears, known as "ocelli" or false eyes, serve two purposes: they help cubs follow their mother through tall grass and deter ambushes from behind.',
      'Their tongue is covered in backward-facing keratin spines called papillae, sharp enough to strip meat cleanly off bone and groom thick fur.',
    ],
  },
  {
    id: 'diet-hunting',
    title: 'Diet, Hunting & Stealth',
    subtitle: 'Masters of patience and explosive power',
    icon: 'Target',
    highlights: [
      { label: 'Hunting Style', value: 'Solitary Ambush Predator' },
      { label: 'Success Rate', value: '1 in 10 to 1 in 20 stalks' },
      { label: 'Single Meal', value: 'Up to 40 kg of meat' },
      { label: 'Padded Paws', value: 'Silent stalking cushions' },
    ],
    content: [
      'Unlike lions that hunt in prides, tigers are solitary ambush hunters. They rely on dense cover, silent padded paws, and camouflage to creep within 10–20 meters before launching an explosive sprint.',
      'Primary prey includes sambar deer, chital, wild boar, gaur, and water buffalo. A healthy adult tiger typically makes one large kill every 5 to 7 days.',
      'Tigers love water—unlike most cats, they actively bathe to cool down in tropical heat and frequently ambush prey near riverbanks.',
    ],
  },
  {
    id: 'lifecycle',
    title: 'Lifecycle, Cubs & Social Behavior',
    subtitle: 'From blind newborn cubs to territorial monarchs',
    icon: 'Heart',
    highlights: [
      { label: 'Gestation', value: '103 – 105 days' },
      { label: 'Litter Size', value: '2 – 4 cubs (up to 7)' },
      { label: 'Independence', value: '18 – 24 months old' },
      { label: 'Home Range', value: '20 – 1,000+ km²' },
    ],
    content: [
      'Tiger cubs are born blind and helpless, weighing around 1 kg. Their eyes open between 6 and 14 days, and they rely completely on their mother’s milk for the first 2 months.',
      'Mothers teach cubs to stalk, pounce, and swim over 18–24 months before young tigers disperse to establish their own territories.',
      'Tigers communicate through scent marking, tree scratches, chuffing (friendly "prusten" snorts), growls, and long-distance roars.',
    ],
  },
  {
    id: 'conservation',
    title: 'Global Conservation & TX2 Recovery',
    subtitle: 'Protecting wild tigers from poaching and habitat fragmentation',
    icon: 'ShieldCheck',
    highlights: [
      { label: 'Wild Population (1900)', value: '~100,000 tigers' },
      { label: 'Wild Population (2010)', value: '~3,200 tigers' },
      { label: 'Wild Population (Today)', value: '~5,574 tigers (Growing!)' },
      { label: 'Top Stronghold', value: 'India (~3,682 tigers)' },
    ],
    content: [
      'Over the 20th century, tigers lost over 93% of their historic range due to habitat fragmentation, trophy hunting, and illegal wildlife trade.',
      'Thanks to Project Tiger (India), Nepal’s TX2 milestone, and Russian Far East anti-poaching corridors, global wild tiger numbers have rebounded from ~3,200 to over 5,500.',
      'Protecting wildlife corridors—narrow forest bridges linking national parks—is the single most important key to genetic diversity and long-term survival.',
    ],
  },
];

export const TIGER_FAQS: FAQItem[] = [
  {
    question: 'How many tiger breeds or subspecies exist in the world?',
    answer:
      'Historically there were 9 recognized tiger subspecies: 6 living (Bengal, Siberian/Amur, Sumatran, Malayan, Indochinese, and South China) and 3 extinct (Caspian, Javan, and Bali). Additionally, rare genetic coat morphs include White, Golden Tabby, Black (pseudo-melanistic), and Maltese (Blue) tigers.',
  },
  {
    question: 'Which is the largest tiger breed in the world?',
    answer:
      'The Siberian (Amur) Tiger is the largest wild cat in the world, with large males reaching up to 306 kg (675 lb) and over 3.3 meters (10.8 ft) in total length.',
  },
  {
    question: 'Are White Tigers a separate species or breed?',
    answer:
      'No. White tigers are a rare recessive genetic color morph of the Royal Bengal Tiger caused by a mutation in the SLC45A2 pigment gene—they are not albinos and still have dark stripes and blue eyes.',
  },
  {
    question: 'Why are a tiger’s stripes unique?',
    answer:
      'Just like human fingerprints, every tiger’s stripe pattern is genetically and developmentally unique. Scientists use camera-trap stripe-matching software to count individual wild tigers accurately.',
  },
  {
    question: 'How fast can a tiger run and how strong is its bite?',
    answer:
      'Tigers can sprint up to 60–65 km/h (37–40 mph) in short bursts and deliver a crushing bite force of around 1,000–1,050 PSI—nearly double that of a lion.',
  },
];
