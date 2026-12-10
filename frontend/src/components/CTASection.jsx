import { Link } from 'react-router-dom';
import { CalendarCheck, Phone } from 'lucide-react';
import { clinic } from '../data/clinic.js';

export default function CTASection({ title = 'Ready for a healthier smile?', subtitle = 'Book an appointment today — same-day slots are often available. Our team will call you to confirm your visit.' }) {
  return (
    <section className="bg-teal rounded-2xl px-6 py-10 sm:px-10 text-center text-white">
      <h2 className="font-display font-bold text-2xl sm:text-3xl">{title}</h2>
      <p className="mt-3 text-teal-100 max-w-xl mx-auto">{subtitle}</p>
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link to="/book-appointment" className="inline-flex items-center gap-2 bg-white text-teal-dark font-semibold px-6 py-3 rounded-lg">
          <CalendarCheck className="w-5 h-5" /> Book Appointment
        </Link>
        <a href={clinic.phoneHref} className="inline-flex items-center gap-2 border border-white/60 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10">
          <Phone className="w-5 h-5" /> Call {clinic.phoneDisplay}
        </a>
      </div>
      <p className="mt-4 text-xs text-teal-100">{clinic.hoursShort} · Demo contact details for portfolio purposes.</p>
    </section>
  );
}
