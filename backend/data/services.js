const services = [
  {
    name: 'Teeth Cleaning & Polishing',
    slug: 'teeth-cleaning',
    description:
      'A gentle professional cleaning that removes plaque, tartar and surface stains from your teeth and gum line, leaving your mouth fresh and healthy. Recommended every 6 months to prevent gum disease and cavities.',
    benefits: [
      'Removes plaque and tartar that brushing cannot',
      'Prevents gum disease and bad breath',
      'Polishes teeth for a brighter, smoother smile',
      'Early detection of cavities and gum problems',
    ],
    priceFrom: 1499,
    duration: '45 min',
  },
  {
    name: 'Teeth Whitening',
    slug: 'teeth-whitening',
    description:
      'Safe, professional in-clinic whitening that lifts stains from tea, coffee and everyday food, giving you a visibly brighter smile in a single visit — with enamel-safe gels and custom sensitivity care.',
    benefits: [
      'Visibly brighter smile in one sitting',
      'Enamel-safe, dentist-supervised treatment',
      'Removes stubborn tea, coffee and tobacco stains',
      'Custom trays available for at-home top-ups',
    ],
    priceFrom: 4999,
    duration: '60 min',
  },
  {
    name: 'Root Canal Treatment',
    slug: 'root-canal-treatment',
    description:
      'A painless, single-visit root canal that saves your natural tooth. We remove the infected pulp, clean and seal the tooth, and restore it with a crown — using rotary endodontics and digital X-rays for precision.',
    benefits: [
      'Saves your natural tooth — no extraction needed',
      'Painless anaesthesia and gentle technique',
      'Single-visit treatment in most cases',
      'Digital X-ray guided precision',
    ],
    priceFrom: 6500,
    duration: '60-90 min',
  },
  {
    name: 'Dental Implants',
    slug: 'dental-implants',
    description:
      'Permanent, natural-looking replacement for missing teeth. A titanium implant is placed in the jawbone and topped with a custom crown that looks, feels and functions like a real tooth.',
    benefits: [
      'Permanent solution that looks and feels natural',
      'Restores chewing and speaking confidence',
      'Prevents jawbone loss after tooth loss',
      'No damage to neighbouring teeth',
    ],
    priceFrom: 24999,
    duration: '60 min',
  },
  {
    name: 'Braces & Aligners',
    slug: 'braces-aligners',
    description:
      'Straighten your teeth at any age with metal braces, ceramic braces or clear aligners. We plan your smile with digital scans and guide you through every step of treatment.',
    benefits: [
      'Straighter teeth and a more confident smile',
      'Clear aligner option — nearly invisible',
      'Digital smile planning before you start',
      'Suitable for teens and adults',
    ],
    priceFrom: 45000,
    duration: 'Consultation 30 min',
  },
  {
    name: 'Tooth Extraction',
    slug: 'tooth-extraction',
    description:
      'Safe, gentle removal of damaged, decayed or impacted teeth — including wisdom teeth — with effective anaesthesia and clear aftercare instructions for a smooth recovery.',
    benefits: [
      'Painless extraction with effective anaesthesia',
      'Wisdom tooth and impacted tooth removal',
      'Sterile, single-use instruments',
      'Clear aftercare guidance for fast healing',
    ],
    priceFrom: 1999,
    duration: '30 min',
  },
  {
    name: 'Dental Checkup',
    slug: 'dental-checkup',
    description:
      'A complete oral health checkup: examination of teeth and gums, digital X-ray if needed, oral cancer screening and a personalised care plan — the best first step for any dental concern.',
    benefits: [
      'Complete teeth and gum examination',
      'Digital X-ray if needed',
      'Oral cancer screening included',
      'Personalised treatment plan and honest advice',
    ],
    priceFrom: 499,
    duration: '30 min',
  },
];

module.exports = services;
