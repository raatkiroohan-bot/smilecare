import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Check, CalendarCheck } from 'lucide-react';
import { getServices } from '../services/api.js';
import { fallbackServices } from '../data/fallbackServices.js';
import CTASection from '../components/CTASection.jsx';

export default function Services() {
  const [services, setServices] = useState(fallbackServices);
  useEffect(() => {
    getServices().then(setServices).catch(() => setServices(fallbackServices));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display font-bold text-4xl text-ink">Services &amp; prices</h1>
      <p className="mt-3 text-slate-600 max-w-2xl leading-relaxed">Every treatment starts with an honest examination and a clear plan. Prices below are starting prices — your dentist will confirm the exact cost before any treatment begins.</p>

      <div className="mt-10 space-y-6">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} className={`border border-slate-200 rounded-2xl p-6 sm:p-8 grid lg:grid-cols-3 gap-6 ${i % 2 === 1 ? 'bg-softblue/60' : 'bg-white'}`}>
            <div className="lg:col-span-2">
              <p className="text-xs font-semibold tracking-wide text-teal uppercase">Treatment {i + 1} of {services.length}</p>
              <h2 className="mt-2 font-display font-bold text-2xl text-ink">
                <Link to={`/services/${s.slug}`} className="hover:text-teal transition-colors">{s.name}</Link>
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">{s.description}</p>
              <ul className="mt-4 grid sm:grid-cols-2 gap-2">
                {s.benefits.map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-slate-700"><Check className="w-4 h-4 text-teal shrink-0 mt-0.5" /> {b}</li>
                ))}
              </ul>
              <Link to={`/services/${s.slug}`} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-teal hover:underline">
                View dedicated {s.name} page &amp; patient reviews →
              </Link>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 h-fit">
              <p className="text-sm text-slate-500">Starting from</p>
              <p className="font-display font-bold text-3xl text-teal mt-1">₹{s.priceFrom.toLocaleString('en-IN')}</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-slate-600"><Clock className="w-4 h-4 text-teal" /> Duration: {s.duration}</p>
              <Link to={`/book-appointment?service=${s.slug}`} className="mt-5 flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold text-sm px-4 py-3 rounded-lg">
                <CalendarCheck className="w-4 h-4" /> Book Appointment
              </Link>
              <p className="mt-3 text-xs text-slate-500 text-center">We will call you to confirm your slot.</p>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10"><CTASection /></div>
    </div>
  );
}
