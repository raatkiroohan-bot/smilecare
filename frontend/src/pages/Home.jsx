import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Phone, ShieldCheck, Sparkles, IndianRupee, Star, MapPin, Clock, MessageCircle, Check } from 'lucide-react';
import { getServices } from '../services/api.js';
import { fallbackServices } from '../data/fallbackServices.js';
import { clinic, dentists, testimonials, galleryImages, heroImage, DEMO_NOTE } from '../data/clinic.js';
import ServiceCard from '../components/ServiceCard.jsx';
import DentistCard from '../components/DentistCard.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import CTASection from '../components/CTASection.jsx';

const whyPoints = [
  { icon: ShieldCheck, title: 'Strict sterilisation', text: 'Autoclaved, single-use instruments and a spotless clinic — your safety comes first.' },
  { icon: Sparkles, title: 'Painless-first care', text: 'Gentle technique and effective anaesthesia, so even nervous patients feel at ease.' },
  { icon: IndianRupee, title: 'Transparent pricing', text: 'Clear price-from for every treatment, explained before we start. No hidden charges.' },
  { icon: Star, title: 'Experienced dentists', text: 'MDS specialists with 7–12 years of experience across root canals, implants, braces and smile design.' },
];

export default function Home() {
  const [services, setServices] = useState(fallbackServices);
  useEffect(() => {
    getServices().then(setServices).catch(() => setServices(fallbackServices));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-softblue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-block bg-white text-teal font-semibold text-xs px-3 py-1.5 rounded-full border border-teal/20">★ 4.9 rated · Sector 70, Mohali</p>
            <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl leading-tight text-ink">A healthier smile starts with gentle, honest dental care.</h1>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">From routine checkups to root canals, implants and clear aligners — experienced dentists, modern equipment and transparent pricing in Mohali.</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link to="/book-appointment" className="inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold px-6 py-3.5 rounded-lg"><CalendarCheck className="w-5 h-5" /> Book Appointment</Link>
              <a href={clinic.phoneHref} className="inline-flex items-center justify-center gap-2 bg-white border border-slate-300 text-ink font-semibold px-6 py-3.5 rounded-lg hover:border-teal"><Phone className="w-5 h-5 text-teal" /> Call {clinic.phoneDisplay}</a>
            </div>
            <p className="mt-3 text-xs text-slate-500">{DEMO_NOTE} Phone number is a demo number.</p>
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              <div><p className="font-display font-bold text-2xl text-teal">12+</p><p className="text-xs text-slate-500">Years of experience</p></div>
              <div><p className="font-display font-bold text-2xl text-teal">15,000+</p><p className="text-xs text-slate-500">Happy smiles</p></div>
              <div><p className="font-display font-bold text-2xl text-teal">4.9 ★</p><p className="text-xs text-slate-500">Patient rating</p></div>
            </div>
          </div>
          <div>
            <img src={heroImage} alt="Dentist treating a smiling patient at SmileCare Dental Clinic" className="w-full h-80 lg:h-[420px] object-cover rounded-2xl shadow-lg" />
            <div className="mt-4 bg-white rounded-xl border border-slate-200 px-5 py-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-teal" /> {clinic.hoursShort}</span>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-teal" /> Sector 70, Mohali</span>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-3xl">
          <h2 className="font-display font-bold text-3xl text-ink">Dental care you can trust, close to home</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">SmileCare Dental Clinic is a modern family dental practice in Sector 70, Mohali. We believe good dentistry starts with listening: we explain your options clearly, recommend only what you need, and treat you gently — whether it is your child&apos;s first checkup or a full smile makeover.</p>
        </div>
      </section>

      {/* Featured services */}
      <section className="bg-slate-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><h2 className="font-display font-bold text-3xl text-ink">Our treatments</h2><p className="mt-2 text-slate-600">Clear prices, honest advice, gentle hands.</p></div>
            <Link to="/services" className="font-semibold text-teal hover:underline">View all services →</Link>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="font-display font-bold text-3xl text-ink">Why patients choose SmileCare</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyPoints.map((p) => (
            <div key={p.title} className="border border-slate-200 rounded-2xl p-6">
              <p.icon className="w-8 h-8 text-teal" />
              <h3 className="mt-4 font-display font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dentists */}
      <section className="bg-softblue py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl text-ink">Meet our dentists</h2>
          <p className="mt-2 text-slate-600">Specialists you can talk to — no jargon, no pressure.</p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dentists.map((d) => <DentistCard key={d.name} dentist={d} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="font-display font-bold text-3xl text-ink">What our patients say</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => <TestimonialCard key={t.name} testimonial={t} />)}
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <h2 className="font-display font-bold text-3xl text-ink">Inside the clinic</h2>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((img) => (
            <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="w-full h-48 object-cover rounded-2xl" />
          ))}
        </div>
      </section>

      {/* Contact strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="border border-slate-200 rounded-2xl p-6 sm:p-8 grid md:grid-cols-3 gap-6 text-sm">
          <div><p className="font-semibold text-ink flex items-center gap-2"><MapPin className="w-4 h-4 text-teal" /> Visit us</p><p className="mt-2 text-slate-600">{clinic.address}</p></div>
          <div><p className="font-semibold text-ink flex items-center gap-2"><Clock className="w-4 h-4 text-teal" /> Opening hours</p><p className="mt-2 text-slate-600">{clinic.hours.map((h) => `${h.days}: ${h.time}`).join(' · ')}</p></div>
          <div><p className="font-semibold text-ink flex items-center gap-2"><MessageCircle className="w-4 h-4 text-teal" /> Call or WhatsApp</p><p className="mt-2 text-slate-600"><a href={clinic.phoneHref} className="text-teal font-semibold">{clinic.phoneDisplay}</a> · <a href={clinic.whatsappLink} target="_blank" rel="noreferrer" className="text-teal font-semibold">WhatsApp</a> (demo)</p></div>
        </div>
        <div className="mt-8"><CTASection /></div>
      </section>
    </div>
  );
}
