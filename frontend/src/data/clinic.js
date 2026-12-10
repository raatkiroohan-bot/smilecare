export const DEMO_NOTE = 'Demo contact details for portfolio purposes.';
export const clinic = {
  name: 'SmileCare Dental Clinic',
  tagline: 'Gentle, honest dental care in Mohali',
  address: 'SCO 45-46, 2nd Floor, Sector 70, Mohali, Punjab 160071',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  whatsappLink:
    'https://wa.me/919876543210?text=' + encodeURIComponent('Hi SmileCare, I would like to book a dental appointment.'),
  email: 'hello@smilecare-mohali.in',
  hours: [
    { days: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 2:00 PM (Emergency)' },
  ],
  hoursShort: 'Mon–Sat 10 AM – 8 PM · Sun 10 AM – 2 PM (Emergency)',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Sector+70+Mohali+Punjab',
};

export const dentists = [
  {
    name: 'Dr. Simran Kaur',
    qualification: 'MDS — Chief Dental Surgeon',
    experience: '12 yrs experience',
    focus: 'Root Canal & Implants',
    bio: 'Chief Dental Surgeon at SmileCare. Dr. Kaur specialises in painless root canals and dental implants, and has restored smiles for over a decade in Mohali.',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Dr. Arjun Mehta',
    qualification: 'MDS — Orthodontist',
    experience: '9 yrs experience',
    focus: 'Braces & Aligners',
    bio: 'Orthodontist who plans straighter smiles with digital scans — metal braces, ceramic braces and clear aligners for teens and adults.',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Dr. Neha Sharma',
    qualification: 'BDS — Cosmetic Dentistry',
    experience: '7 yrs experience',
    focus: 'Whitening & Smile Design',
    bio: 'Cosmetic dentist focused on whitening, veneers and smile design — natural-looking results, never overdone.',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80&auto=format&fit=crop',
  },
];

export const testimonials = [
  { name: 'Gurpreet Singh', treatment: 'Root Canal Treatment', text: 'I was scared of root canals, but Dr. Kaur made it completely painless. I went back to work the same day. Honest pricing, no unnecessary treatment suggested.', rating: 5 },
  { name: 'Ananya Verma', treatment: 'Teeth Whitening', text: 'My smile looks brighter after just one sitting, and the team explained everything before starting. The clinic is spotless and the staff are genuinely kind.', rating: 5 },
  { name: 'Rahul Malhotra', treatment: 'Braces & Aligners', text: 'Clear aligners fitted perfectly and every follow-up was on time. They answered all my questions on WhatsApp. Best dental experience I have had in Mohali.', rating: 5 },
  { name: 'Simranjeet Kaur', treatment: 'Dental Implants', text: 'After losing a tooth I felt conscious smiling. The implant feels like my own tooth now. The doctor took time to explain the whole plan and the cost upfront.', rating: 5 },
];

export const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&q=80&auto=format&fit=crop', alt: 'Modern dental chair at SmileCare clinic' },
  { src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=900&q=80&auto=format&fit=crop', alt: 'Dentist examining a patient' },
  { src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=900&q=80&auto=format&fit=crop', alt: 'Smiling patient after dental treatment' },
  { src: 'https://images.unsplash.com/photo-1609840112855-9ab5ad7d2549?w=900&q=80&auto=format&fit=crop', alt: 'Dental clinic interior' },
];

export const heroImage = 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200&q=80&auto=format&fit=crop';
export const aboutImage = 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&q=80&auto=format&fit=crop';
