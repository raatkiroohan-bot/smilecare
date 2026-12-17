// Rich landing-page content keyed by service slug for dedicated /services/:slug pages.
export const serviceLandingData = {
  'root-canal-treatment': {
    priorityLabel: 'Most Requested Treatment',
    badge: 'Painless Single-Visit Endodontics · Sector 70, Mohali',
    headline: 'Painless Root Canal Treatment to Save Your Natural Tooth',
    subheadline:
      'Relieve toothache fast with rotary endodontics and digital X-ray precision. Most root canals at SmileCare are completed in a single comfortable sitting with transparent, upfront pricing.',
    specialistName: 'Dr. Simran Kaur',
    intentTitle: 'Signs you may need a root canal',
    intentItems: [
      'Sharp or throbbing toothache when chewing or biting down',
      'Lingering sensitivity to hot tea, coffee, or cold drinks',
      'Swollen or tender gums near a decayed or cracked tooth',
      'Deep cavity or darkened tooth that you want to save instead of extracting',
    ],
    steps: [
      { title: 'Digital X-ray & honest checkup', detail: 'We pinpoint the infection and confirm whether a root canal is genuinely needed — no unnecessary procedures.' },
      { title: 'Gentle local anaesthesia', detail: 'Modern numbing gel and anaesthesia ensure you feel pressure at most, never sharp pain.' },
      { title: 'Rotary cleaning & sealing', detail: 'Infected pulp is removed with precision rotary instruments, disinfected, and sealed cleanly.' },
      { title: 'Crown protection', detail: 'We advise on a durable crown to protect your saved tooth for years of normal chewing.' },
    ],
    pricingNote: 'Starting from ₹6,500 for standard single-sitting RCT. Exact fee (including crown options if needed) is shared upfront before treatment begins.',
    includes: [
      'Digital X-ray assessment during consultation',
      'Local anaesthesia & painless isolation',
      'Rotary endodontic cleaning & biocompatible filling',
      'Post-treatment care guide & follow-up check',
    ],
    reviews: [
      {
        name: 'Gurpreet Singh',
        treatment: 'Root Canal Treatment',
        rating: 5,
        text: 'I was scared of root canals, but Dr. Kaur made it completely painless. I went back to work the same day. Honest pricing, no unnecessary treatment suggested.',
      },
      {
        name: 'Harpreet Gill',
        treatment: 'Single-Visit Root Canal',
        rating: 5,
        text: 'Came in with severe molar pain at 11 AM and walked out pain-free in under an hour. Everything was explained on the X-ray screen before starting.',
      },
      {
        name: 'Meenakshi Sharma',
        treatment: 'Root Canal & Crown',
        rating: 5,
        text: 'Clean clinic, gentle hands, and zero surprise charges. My tooth feels completely natural again.',
      },
    ],
    faqs: [
      { q: 'Is a root canal treatment painful?', a: 'No. We use effective topical numbing and local anaesthesia so the procedure feels similar to getting a routine filling.' },
      { q: 'Can it really be done in a single visit?', a: 'Yes, most uncomplicated root canals are completed in one 60–90 minute sitting. Severe infections may need a second short visit.' },
      { q: 'Is a dental crown always required afterwards?', a: 'Back teeth (molars and premolars) usually need a crown to prevent fracture while chewing. Your dentist will show you the X-ray and explain your options.' },
    ],
  },

  'dental-implants': {
    priorityLabel: 'Permanent Tooth Replacement',
    badge: 'Titanium Implants & Custom Crowns · Mohali',
    headline: 'Natural-Looking Dental Implants Built to Last Decades',
    subheadline:
      'Replace one or more missing teeth without grinding down neighbouring healthy teeth. Transparent treatment plan, staged pricing, and 3D-guided implant placement.',
    specialistName: 'Dr. Simran Kaur',
    intentTitle: 'When dental implants are the right choice',
    intentItems: [
      'You have a single missing tooth or gap affecting your smile or chewing',
      'Loose dentures make eating or speaking uncomfortable',
      'You want a fixed, permanent solution that prevents jawbone shrinkage',
      'You prefer not to trim adjacent healthy teeth for a traditional bridge',
    ],
    steps: [
      { title: 'Scan & bone evaluation', detail: 'We assess jawbone density and map the ideal implant position with digital imaging.' },
      { title: 'Gentle implant placement', detail: 'A medical-grade titanium post is placed under local anaesthesia in a comfortable 60-minute visit.' },
      { title: 'Healing & integration', detail: 'The implant bonds naturally with your jawbone while you wear a neat temporary tooth if needed.' },
      { title: 'Custom crown fitting', detail: 'A shade-matched ceramic or zirconia crown is secured for natural biting strength and appearance.' },
    ],
    pricingNote: 'Starting from ₹24,999 per implant. We provide a complete written estimate covering implant fixture, abutment, and crown options before you decide.',
    includes: [
      'Comprehensive implant & bone assessment',
      'Biocompatible titanium implant fixture',
      'Staged payment clarity — pay per phase',
      'Long-term hygiene & bite follow-up',
    ],
    reviews: [
      {
        name: 'Simranjeet Kaur',
        treatment: 'Dental Implants',
        rating: 5,
        text: 'After losing a tooth I felt conscious smiling. The implant feels like my own tooth now. The doctor took time to explain the whole plan and the cost upfront.',
      },
      {
        name: 'Rajinder Pal',
        treatment: 'Molar Implant',
        rating: 5,
        text: 'Very smooth procedure and minimal discomfort afterwards. I can chew comfortably on both sides again.',
      },
      {
        name: 'Kavita Bansal',
        treatment: 'Front Tooth Implant',
        rating: 5,
        text: 'The crown shade matches my natural teeth perfectly. Nobody can tell which tooth is the implant.',
      },
    ],
    faqs: [
      { q: 'How long do dental implants last?', a: 'With good brushing, flossing, and regular checkups, the titanium implant can last a lifetime, while the crown typically lasts 10–15+ years.' },
      { q: 'Is the implant surgery painful?', a: 'The placement is done under local anaesthesia so you do not feel pain during the procedure. Mild soreness afterwards settles in 2–3 days.' },
      { q: 'Why choose an implant over a bridge?', a: 'An implant stands on its own without filing down neighbouring healthy teeth and helps preserve your jawbone.' },
    ],
  },

  'braces-aligners': {
    priorityLabel: 'Orthodontics & Smile Alignment',
    badge: 'Clear Aligners, Ceramic & Metal Braces · Mohali',
    headline: 'Straighter Teeth & Confident Smiles at Any Age',
    subheadline:
      'Whether you prefer nearly invisible clear aligners or reliable ceramic and metal braces, Dr. Arjun Mehta plans every movement with digital scans and clear timelines.',
    specialistName: 'Dr. Arjun Mehta',
    intentTitle: 'What braces & aligners can fix',
    intentItems: [
      'Crowded, overlapping, or crooked front teeth',
      'Visible gaps or spacing between teeth',
      'Overbite, underbite, or crossbite causing uneven wear',
      'Adults and working professionals seeking discreet clear aligners',
    ],
    steps: [
      { title: '30-min orthodontic consultation', detail: 'We examine your bite, take digital scans/photos, and discuss braces vs clear aligners.' },
      { title: 'Digital smile preview', detail: 'See your projected tooth movement and estimated treatment duration before committing.' },
      { title: 'Custom fitting & monthly check-ins', detail: 'Regular, on-time adjustments or aligner tray checkups with WhatsApp support between visits.' },
      { title: 'Retainers for lasting results', detail: 'Custom retainers keep your new smile aligned long after treatment finishes.' },
    ],
    pricingNote: 'Starting from ₹45,000 depending on metal braces, ceramic braces, or clear aligners. Flexible milestone-based payment plans available.',
    includes: [
      'MDS Orthodontist evaluation & bite analysis',
      'Comparison of metal, ceramic, and clear aligners',
      'Clear timeline & total package quote upfront',
      'Dedicated WhatsApp support for aligner questions',
    ],
    reviews: [
      {
        name: 'Rahul Malhotra',
        treatment: 'Braces & Aligners',
        rating: 5,
        text: 'Clear aligners fitted perfectly and every follow-up was on time. They answered all my questions on WhatsApp. Best dental experience I have had in Mohali.',
      },
      {
        name: 'Nandini Verma',
        treatment: 'Clear Aligners',
        rating: 5,
        text: 'Nobody at my office even noticed I was wearing aligners. Seeing the digital plan on day one gave me so much confidence.',
      },
      {
        name: 'Aarav Gupta',
        treatment: 'Ceramic Braces',
        rating: 5,
        text: 'Dr. Arjun explained every step patiently and never rushed appointments. Very happy with my smile transformation.',
      },
    ],
    faqs: [
      { q: 'Should I choose clear aligners or braces?', a: 'Clear aligners are removable and nearly invisible, ideal for mild-to-moderate crowding. Ceramic or metal braces are great for complex bite corrections.' },
      { q: 'How long does orthodontic treatment take?', a: 'Most cases take 8 to 18 months depending on alignment complexity. You get a clear estimate at your consultation.' },
      { q: 'Can adults get braces or aligners?', a: 'Yes! Many of our aligner and ceramic braces patients are working adults in their 20s, 30s, and 40s.' },
    ],
  },

  'teeth-whitening': {
    priorityLabel: 'Cosmetic Smile Brightening',
    badge: 'Enamel-Safe In-Clinic Whitening · Sector 70, Mohali',
    headline: 'Visibly Brighter Smile in a Single 60-Minute Visit',
    subheadline:
      'Lift years of tea, coffee, and everyday food stains safely under dentist supervision — with enamel-safe whitening gels and custom sensitivity care.',
    specialistName: 'Dr. Neha Sharma',
    intentTitle: 'Ideal if you want to',
    intentItems: [
      'Remove stubborn tea, coffee, or turmeric staining quickly',
      'Brighten your smile before a wedding, interview, or family event',
      'Avoid harsh over-the-counter strips that cause uneven results or sensitivity',
      'Maintain brightness with optional custom at-home touch-up trays',
    ],
    steps: [
      { title: 'Shade check & surface prep', detail: 'We record your current shade and ensure teeth and gums are healthy before whitening.' },
      { title: 'Gum protection barrier', detail: 'A protective barrier shields your gums so the whitening gel works only on tooth enamel.' },
      { title: 'Controlled whitening cycles', detail: 'Dentist-supervised, enamel-safe gel lifts deep stains comfortably in one sitting.' },
      { title: 'Desensitising polish', detail: 'We finish with a soothing mineral polish and simple 48-hour food guidance.' },
    ],
    pricingNote: 'Starting from ₹4,999 for a full in-clinic whitening session. If scaling/cleaning is needed first for best results, we tell you upfront.',
    includes: [
      'Pre-whitening enamel & gum check',
      'Protective gum barrier application',
      'Single-visit professional whitening cycles',
      'Post-care sensitivity gel & shade comparison',
    ],
    reviews: [
      {
        name: 'Ananya Verma',
        treatment: 'Teeth Whitening',
        rating: 5,
        text: 'My smile looks brighter after just one sitting, and the team explained everything before starting. The clinic is spotless and the staff are genuinely kind.',
      },
      {
        name: 'Rohan Khanna',
        treatment: 'Wedding Smile Whitening',
        rating: 5,
        text: 'Zero sensitivity afterwards and a natural-looking improvement — bright without looking artificial.',
      },
      {
        name: 'Pooja Sethi',
        treatment: 'Stain Removal & Whitening',
        rating: 5,
        text: 'Years of coffee stains gone in an hour. Wish I had done this sooner!',
      },
    ],
    faqs: [
      { q: 'Will teeth whitening damage my enamel?', a: 'No. Dentist-supervised whitening uses pH-balanced, enamel-safe gels that lift stains without eroding tooth structure.' },
      { q: 'How many shades lighter will my teeth get?', a: 'Most patients see 3 to 6 shades of natural brightening in a single 60-minute visit, depending on stain type.' },
      { q: 'How long do whitening results last?', a: 'Typically 6 to 12+ months with good brushing and limiting heavy staining drinks like black coffee or tea.' },
    ],
  },

  'teeth-cleaning': {
    priorityLabel: 'Preventive Hygiene & Local Care',
    badge: 'Gentle Scaling & Polishing · Sector 70, Mohali',
    headline: 'Gentle Teeth Cleaning & Polishing for Fresh, Healthy Gums',
    subheadline:
      'Remove stubborn plaque, tartar, and surface stains that daily brushing misses. A quick 45-minute preventive visit that protects your teeth and saves you from costly treatments later.',
    specialistName: 'Dr. Neha Sharma',
    intentTitle: 'Why patients book a professional cleaning',
    intentItems: [
      'Bleeding gums when brushing or persistent bad breath',
      'Yellow tartar buildup along the lower front teeth or gum line',
      'Surface stains from tea, coffee, or everyday meals',
      'Routine 6-month preventive checkup to catch cavities early',
    ],
    steps: [
      { title: 'Gum & tooth inspection', detail: 'Quick, honest check of your gums and teeth to spot early cavities or tartar buildup.' },
      { title: 'Ultrasonic scaling', detail: 'Gentle water-cooled vibrations loosen and wash away hardened tartar without scraping enamel.' },
      { title: 'Smooth polishing', detail: 'A gentle polish buffs away surface stains and leaves teeth feeling clean and smooth.' },
      { title: 'Personalised home-care tips', detail: 'Practical brushing and flossing advice tailored to your teeth — no product upselling.' },
    ],
    pricingNote: 'Starting from ₹1,499 for complete ultrasonic scaling and polishing in a single 45-minute appointment.',
    includes: [
      'Ultrasonic plaque & tartar removal',
      'Full-mouth stain polishing',
      'Gum health & cavity screening',
      'Personalised oral hygiene guidance',
    ],
    reviews: [
      {
        name: 'Manpreet Kaur',
        treatment: 'Teeth Cleaning & Polishing',
        rating: 5,
        text: 'Very gentle scaling — my gums used to bleed every time I brushed and that stopped within a week of cleaning.',
      },
      {
        name: 'Vikramjit Singh',
        treatment: 'Routine Scaling',
        rating: 5,
        text: 'Clean, punctual, and ₹1,499 exactly as listed on the website. Great for a 6-month checkup in Mohali.',
      },
    ],
    faqs: [
      { q: 'Does teeth cleaning loosen teeth or scratch enamel?', a: 'No. Ultrasonic scalers use gentle vibrations and water to remove tartar only; they do not cut or weaken healthy tooth enamel.' },
      { q: 'How often should I get teeth cleaning done?', a: 'Every 6 months is ideal for most adults to prevent gum disease and catch small cavities early.' },
      { q: 'How long does the appointment take?', a: 'Usually 30 to 45 minutes, and you can eat normally right after.' },
    ],
  },

  'tooth-extraction': {
    priorityLabel: 'Gentle Surgical Care',
    badge: 'Painless & Wisdom Tooth Removal · Mohali',
    headline: 'Safe, Gentle Tooth & Wisdom Tooth Extraction',
    subheadline:
      'When a severely decayed, fractured, or impacted wisdom tooth cannot be saved, we remove it comfortably with effective anaesthesia and clear aftercare for fast healing.',
    specialistName: 'Dr. Simran Kaur',
    intentTitle: 'When extraction is recommended',
    intentItems: [
      'Painful, impacted, or partially erupted wisdom teeth',
      'Severely broken or decayed teeth beyond root canal restoration',
      'Overcrowded teeth prior to orthodontic braces (when advised)',
      'Loose teeth caused by advanced gum infection',
    ],
    steps: [
      { title: 'X-ray & root check', detail: 'We evaluate root shape and nerve position before planning a simple or wisdom-tooth removal.' },
      { title: 'Effective numbing', detail: 'Local anaesthesia ensures you feel gentle pressure only, with no sharp pain.' },
      { title: 'Sterile, careful removal', detail: 'Using autoclaved, single-use instruments to protect surrounding bone and gums.' },
      { title: 'Clear recovery plan', detail: 'Printed aftercare instructions, medication guidance, and follow-up support.' },
    ],
    pricingNote: 'Starting from ₹1,999 for simple extractions. Impacted wisdom tooth surgery pricing is confirmed upfront after X-ray review.',
    includes: [
      'Pre-extraction digital X-ray review',
      'Effective local anaesthesia',
      'Sterile single-use surgical consumables',
      'Written aftercare & WhatsApp check-in',
    ],
    reviews: [
      {
        name: 'Sukhdeep Singh',
        treatment: 'Wisdom Tooth Extraction',
        rating: 5,
        text: 'Was dreading my wisdom tooth removal, but Dr. Kaur finished it smoothly in 20 minutes with barely any swelling.',
      },
    ],
    faqs: [
      { q: 'Will we try to save the tooth first?', a: 'Always. We only recommend extraction when a tooth cannot be predictably saved with a filling or root canal.' },
      { q: 'How long is recovery after a tooth extraction?', a: 'Most patients feel comfortable within 24–48 hours and heal fully over 7–10 days following our soft-diet and hygiene tips.' },
    ],
  },

  'dental-checkup': {
    priorityLabel: 'First Visit & Diagnosis',
    badge: 'Complete Oral Exam · Sector 70, Mohali',
    headline: 'Complete Dental Checkup & Honest Treatment Plan',
    subheadline:
      'Not sure what your tooth needs? Start with a thorough 30-minute examination, digital X-ray if required, and clear, pressure-free advice.',
    specialistName: 'Dr. Simran Kaur',
    intentTitle: 'Best first step if you have',
    intentItems: [
      'A mild ache or sensitivity and want an honest diagnosis',
      'Not visited a dentist in over 6–12 months',
      'Want a second opinion on a recommended root canal or implant',
      'Looking for a trustworthy family dentist in Mohali',
    ],
    steps: [
      { title: 'Listen to your concerns', detail: 'We start by understanding your symptoms, history, and comfort preferences.' },
      { title: 'Full teeth & gum exam', detail: 'Careful check of every tooth, gums, bite, and routine oral cancer screening.' },
      { title: 'Digital X-ray if needed', detail: 'Only taken when clinically helpful to see between teeth or below the gums.' },
      { title: 'Clear written plan', detail: 'You leave knowing what is healthy, what needs attention, and exact costs.' },
    ],
    pricingNote: 'Consultation starting from ₹499. You receive an honest breakdown before any treatment is scheduled.',
    includes: [
      'Complete teeth & gum examination',
      'Oral cancer screening included',
      'Clear priority-wise treatment plan',
      'Zero obligation to start treatment the same day',
    ],
    reviews: [
      {
        name: 'Deepak Malhotra',
        treatment: 'Dental Checkup',
        rating: 5,
        text: 'Went for a second opinion after another clinic quoted 3 root canals. SmileCare showed me only one tooth needed a simple filling. Truly honest.',
      },
    ],
    faqs: [
      { q: 'Can I get treatment on the same day as my checkup?', a: 'Yes, for cleanings, fillings, and most root canals we can often start the same day if you wish.' },
      { q: 'Is the checkup suitable for children and seniors?', a: 'Yes, our gentle approach works well for kids, anxious adults, and senior family members.' },
    ],
  },
};
