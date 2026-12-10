import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { clinic, DEMO_NOTE } from '../data/clinic.js';

export default function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <p className="font-display font-bold text-xl text-white">SmileCare Dental Clinic</p>
          <p className="mt-3 text-sm leading-relaxed">Gentle, honest dental care in Mohali. Modern equipment, strict sterilisation and transparent pricing.</p>
          <p className="mt-4 text-xs text-slate-400">{DEMO_NOTE}</p>
        </div>
        <div>
          <h3 className="font-display font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="w-4 h-4 shrink-0 text-teal-300 mt-0.5" /> {clinic.address}</li>
            <li><a href={clinic.phoneHref} className="flex gap-2 hover:text-white"><Phone className="w-4 h-4 shrink-0 text-teal-300 mt-0.5" /> {clinic.phoneDisplay} (demo)</a></li>
            <li><a href={`mailto:${clinic.email}`} className="flex gap-2 hover:text-white"><Mail className="w-4 h-4 shrink-0 text-teal-300 mt-0.5" /> {clinic.email} (demo)</a></li>
            <li><a href={clinic.whatsappLink} target="_blank" rel="noreferrer" className="flex gap-2 hover:text-white"><MessageCircle className="w-4 h-4 shrink-0 text-teal-300 mt-0.5" /> WhatsApp us (demo)</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display font-semibold text-white mb-4">Opening Hours</h3>
          <ul className="space-y-3 text-sm">
            {clinic.hours.map((h) => (
              <li key={h.days} className="flex gap-2"><Clock className="w-4 h-4 shrink-0 text-teal-300 mt-0.5" /><span><span className="text-white font-medium">{h.days}</span><br />{h.time}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/services" className="hover:text-white">Services &amp; Prices</Link></li>
            <li><Link to="/about" className="hover:text-white">About Our Dentists</Link></li>
            <li><Link to="/book-appointment" className="hover:text-white">Book Appointment</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact &amp; Directions</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-slate-400 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} SmileCare Dental Clinic, Mohali. All rights reserved.</span>
          <span>{DEMO_NOTE}</span>
        </div>
      </div>
    </footer>
  );
}
