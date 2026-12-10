import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';
import { clinic } from '../data/clinic.js';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="w-10 h-10 rounded-full bg-teal text-white flex items-center justify-center font-display font-bold text-lg">S</span>
            <span className="leading-tight">
              <span className="block font-display font-bold text-lg text-ink">SmileCare</span>
              <span className="block text-xs text-slate-500">Dental Clinic · Mohali</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `text-sm font-semibold ${isActive ? 'text-teal' : 'text-slate-700 hover:text-teal'}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <a href={clinic.phoneHref} className="flex items-center gap-2 text-sm font-semibold text-ink hover:text-teal">
              <Phone className="w-4 h-4 text-teal" /> {clinic.phoneDisplay}
            </a>
            <Link to="/book-appointment" className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold text-sm px-4 py-2.5 rounded-lg">
              <CalendarCheck className="w-4 h-4" /> Book Appointment
            </Link>
          </div>
          <button className="md:hidden p-2 text-ink" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {open && (
          <nav className="md:hidden pb-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="px-2 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-softblue">
                {l.label}
              </NavLink>
            ))}
            <a href={clinic.phoneHref} className="flex items-center gap-2 px-2 py-2.5 text-sm font-semibold text-ink"><Phone className="w-4 h-4 text-teal" /> {clinic.phoneDisplay} (demo)</a>
            <Link to="/book-appointment" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 bg-teal text-white font-semibold text-sm px-4 py-3 rounded-lg">
              <CalendarCheck className="w-4 h-4" /> Book Appointment
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
