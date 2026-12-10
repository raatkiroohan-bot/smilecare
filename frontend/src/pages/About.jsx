import { ShieldCheck, Heart, BadgeCheck, Sparkles, Zap } from 'lucide-react';
import { dentists, aboutImage } from '../data/clinic.js';
import DentistCard from '../components/DentistCard.jsx';
import CTASection from '../components/CTASection.jsx';

const values = [
  { icon: Heart, title: 'Gentle first', text: 'We treat nervous patients every day. No judgement, no rushing — just calm, careful dentistry.' },
  { icon: BadgeCheck, title: 'Honest advice', text: 'We recommend only what you need and explain the cost before we start. If a treatment can wait, we will tell you.' },
  { icon: ShieldCheck, title: 'Safety always', text: 'Autoclaved instruments, single-use disposables and strict infection control in every room.' },
];

const facilities = [
  { icon: Zap, title: 'Digital X-ray', text: 'Low-radiation digital X-rays for accurate diagnosis in seconds.' },
  { icon: ShieldCheck, title: 'Sterilisation', text: 'Hospital-grade autoclave sterilisation and single-use instruments.' },
  { icon: Sparkles, title: 'Painless anaesthesia', text: 'Modern anaesthesia techniques for comfortable, stress-free treatment.' },
  { icon: BadgeCheck, title: 'Modern equipment', text: 'Rotary endodontics, digital scans and modern dental chairs.' },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="font-display font-bold text-4xl text-ink">About SmileCare Dental Clinic</h1>
          <p className="mt-4 text-slate-600 leading-relaxed">SmileCare began with a simple idea: dental care in Mohali should be gentle, honest and affordable. Our clinic in Sector 70 brings together experienced MDS specialists, modern equipment and a calm, clean environment — so a visit to the dentist feels like a visit you can look forward to, not dread.</p>
          <p className="mt-3 text-slate-600 leading-relaxed">We treat whole families: children&apos;s first checkups, working professionals fitting in a cleaning, and older patients restoring their smile with implants. Whatever brings you in, you will leave knowing exactly what was done, why, and what it cost.</p>
        </div>
        <img src={aboutImage} alt="Modern dental clinic interior at SmileCare" className="w-full h-80 object-cover rounded-2xl shadow-lg" />
      </div>

      <section className="mt-14">
        <h2 className="font-display font-bold text-3xl text-ink">Our mission &amp; values</h2>
        <div className="mt-6 grid sm:grid-cols-3 gap-6">
          {values.map((v) => (
            <div key={v.title} className="border border-slate-200 rounded-2xl p-6">
              <v.icon className="w-8 h-8 text-teal" />
              <h3 className="mt-4 font-display font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display font-bold text-3xl text-ink">Meet our dentists</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dentists.map((d) => <DentistCard key={d.name} dentist={d} />)}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display font-bold text-3xl text-ink">Facilities at the clinic</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((f) => (
            <div key={f.title} className="bg-softblue rounded-2xl p-6">
              <f.icon className="w-8 h-8 text-teal" />
              <h3 className="mt-4 font-display font-bold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display font-bold text-3xl text-ink">Why patients trust us</h2>
        <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-slate-700">
          {['12+ years of combined specialist experience', '15,000+ smiles treated', '4.9★ patient rating', 'Transparent, written treatment plans', 'Same-day appointments often available', 'Sunday emergency hours (10 AM – 2 PM)'].map((t) => (
            <li key={t} className="flex gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm"><BadgeCheck className="w-5 h-5 text-teal shrink-0" /> {t}</li>
          ))}
        </ul>
      </section>

      <div className="mt-12"><CTASection /></div>
    </div>
  );
}
