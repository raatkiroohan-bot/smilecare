import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Check } from 'lucide-react';

export default function ServiceCard({ service }) {
  return (
    <article className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col hover:shadow-lg hover:border-teal/40 transition-shadow">
      <Link to={`/services/${service.slug}`} className="font-display font-bold text-lg text-ink hover:text-teal transition-colors">
        <h3>{service.name}</h3>
      </Link>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{service.description}</p>
      <ul className="mt-4 space-y-1.5">
        {service.benefits.slice(0, 3).map((b) => (
          <li key={b} className="flex gap-2 text-sm text-slate-700"><Check className="w-4 h-4 text-teal shrink-0 mt-0.5" /> {b}</li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="font-display font-bold text-teal">₹{service.priceFrom.toLocaleString('en-IN')} <span className="text-xs font-sans font-normal text-slate-500">onwards</span></span>
        <span className="flex items-center gap-1 text-slate-500"><Clock className="w-4 h-4" /> {service.duration}</span>
      </div>
      <div className="mt-5 flex flex-col gap-2">
        <Link to={`/book-appointment?service=${service.slug}`} className="inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold text-sm px-4 py-2.5 rounded-lg">
          Book Appointment <ArrowRight className="w-4 h-4" />
        </Link>
        <Link to={`/services/${service.slug}`} className="inline-flex items-center justify-center text-xs font-semibold text-teal hover:underline py-1">
          Treatment details &amp; reviews →
        </Link>
      </div>
    </article>
  );
}
