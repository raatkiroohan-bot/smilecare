import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CalendarCheck,
  Phone,
  Clock,
  Check,
  ShieldCheck,
  Star,
  ChevronRight,
  ArrowLeft,
  MessageCircle,
  IndianRupee,
} from 'lucide-react';
import { getServices } from '../services/api.js';
import { fallbackServices } from '../data/fallbackServices.js';
import { clinic, dentists, DEMO_NOTE } from '../data/clinic.js';
import { serviceLandingData } from '../data/serviceLandingData.js';
import DentistCard from '../components/DentistCard.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import CTASection from '../components/CTASection.jsx';

export default function ServiceDetail() {
  const { slug } = useParams();
  const [services, setServices] = useState(fallbackServices);

  useEffect(() => {
    getServices().then(setServices).catch(() => setServices(fallbackServices));
  }, []);

  const service = services.find((s) => s.slug === slug);
  const landing = serviceLandingData[slug];

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display font-bold text-3xl text-ink">Treatment not found</h1>
        <p className="mt-3 text-slate-600">
          We could not find the dental treatment page you requested. Explore all SmileCare treatments or book a checkup.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/services" className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold px-5 py-3 rounded-lg">
            <ArrowLeft className="w-4 h-4" /> View all services
          </Link>
          <Link to="/book-appointment" className="inline-flex items-center gap-2 border border-slate-300 text-ink font-semibold px-5 py-3 rounded-lg hover:border-teal">
            <CalendarCheck className="w-4 h-4 text-teal" /> Book Appointment
          </Link>
        </div>
      </div>
    );
  }

  const specialist = dentists.find((d) => d.name === landing?.specialistName) || dentists[0];
  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-softblue border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Link to="/" className="hover:text-teal">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:text-teal">Services</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-ink font-semibold">{service.name}</span>
          </nav>

          <div className="mt-6 grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <p className="inline-block bg-white text-teal font-semibold text-xs px-3 py-1.5 rounded-full border border-teal/20">
                {landing?.badge || `${service.name} · Sector 70, Mohali`}
              </p>
              <h1 className="mt-4 font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight text-ink">
                {landing?.headline || service.name}
              </h1>
              <p className="mt-4 text-slate-600 text-lg leading-relaxed max-w-2xl">
                {landing?.subheadline || service.description}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Link
                  to={`/book-appointment?service=${service.slug}`}
                  className="inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold px-6 py-3.5 rounded-lg"
                >
                  <CalendarCheck className="w-5 h-5" /> Book {service.name}
                </Link>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-white border border-slate-300 text-ink font-semibold px-6 py-3.5 rounded-lg hover:border-teal"
                >
                  <Phone className="w-5 h-5 text-teal" /> Call {clinic.phoneDisplay}
                </a>
                <a
                  href={clinic.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white border border-slate-300 text-ink font-semibold px-5 py-3.5 rounded-lg hover:border-teal"
                >
                  <MessageCircle className="w-5 h-5 text-teal" /> WhatsApp
                </a>
              </div>
              <p className="mt-3 text-xs text-slate-500">{DEMO_NOTE} Honest diagnosis &amp; exact cost confirmed before treatment starts.</p>
            </div>

            {/* Quick Summary / Pricing Card */}
            <aside className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              {landing?.priorityLabel && (
                <p className="text-xs font-semibold tracking-wide text-teal uppercase">{landing.priorityLabel}</p>
              )}
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display font-bold text-3xl text-teal">₹{service.priceFrom.toLocaleString('en-IN')}</span>
                <span className="text-sm text-slate-500">onwards</span>
              </div>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                <Clock className="w-4 h-4 text-teal" /> Typical duration: <strong className="text-ink">{service.duration}</strong>
              </p>

              <div className="mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-sm text-slate-700">
                <p className="flex items-center gap-2"><Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" /> 4.9 ★ rated clinic in Mohali</p>
                <p className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-teal shrink-0" /> Strict autoclaved sterilisation</p>
                <p className="flex items-center gap-2"><IndianRupee className="w-4 h-4 text-teal shrink-0" /> Upfront pricing, zero hidden fees</p>
              </div>

              <Link
                to={`/book-appointment?service=${service.slug}`}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold text-sm px-4 py-3 rounded-lg"
              >
                <CalendarCheck className="w-4 h-4" /> Reserve Your Slot
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Treatment Intent & Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-2 gap-8">
          {landing?.intentItems && (
            <div className="border border-slate-200 rounded-2xl p-6 sm:p-8 bg-white">
              <h2 className="font-display font-bold text-2xl text-ink">{landing.intentTitle}</h2>
              <ul className="mt-5 space-y-3">
                {landing.intentItems.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-700 text-sm leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-teal/10 text-teal flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border border-slate-200 rounded-2xl p-6 sm:p-8 bg-softblue/50">
            <h2 className="font-display font-bold text-2xl text-ink">Why patients choose SmileCare for {service.name}</h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{service.description}</p>
            <ul className="mt-5 space-y-3">
              {service.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-slate-700 text-sm leading-relaxed">
                  <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Step-by-Step Procedure */}
      {landing?.steps && (
        <section className="bg-slate-50 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-3xl text-ink">What to expect at your visit</h2>
            <p className="mt-2 text-slate-600">Clear, unhurried steps — we explain everything before we begin.</p>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {landing.steps.map((step, idx) => (
                <div key={step.title} className="bg-white border border-slate-200 rounded-2xl p-6">
                  <span className="w-8 h-8 rounded-full bg-teal text-white font-display font-bold text-sm flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <h3 className="mt-4 font-display font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing Transparency & Lead Specialist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 border border-slate-200 rounded-2xl p-6 sm:p-8 bg-white">
            <p className="text-xs font-semibold tracking-wide text-teal uppercase">Transparent Pricing</p>
            <h2 className="mt-2 font-display font-bold text-2xl text-ink">
              {service.name} cost &amp; what&apos;s included
            </h2>
            <p className="mt-3 text-slate-600 text-sm leading-relaxed">
              {landing?.pricingNote || `Starting from ₹${service.priceFrom.toLocaleString('en-IN')}. Exact cost is confirmed after examination.`}
            </p>
            {landing?.includes && (
              <ul className="mt-5 grid sm:grid-cols-2 gap-3">
                {landing.includes.map((inc) => (
                  <li key={inc} className="flex gap-2.5 text-sm text-slate-700 bg-softblue/50 rounded-xl px-4 py-3">
                    <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                    {inc}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                to={`/book-appointment?service=${service.slug}`}
                className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white font-semibold text-sm px-5 py-3 rounded-lg"
              >
                <CalendarCheck className="w-4 h-4" /> Book Consultation
              </Link>
              <span className="text-xs text-slate-500">No hidden charges · Written estimate provided</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-teal uppercase mb-3">Your Lead Specialist</p>
            <DentistCard dentist={specialist} />
          </div>
        </div>
      </section>

      {/* Patient Reviews */}
      {landing?.reviews && landing.reviews.length > 0 && (
        <section className="bg-softblue py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-3xl text-ink">Patient stories for {service.name}</h2>
                <p className="mt-2 text-slate-600">Real feedback themes from Mohali patients — painless care and honest pricing.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 bg-white border border-teal/20 text-teal font-semibold text-sm px-3.5 py-1.5 rounded-full">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> 4.9 / 5 Patient Rating
              </span>
            </div>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {landing.reviews.map((t) => (
                <TestimonialCard key={t.name} testimonial={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {landing?.faqs && landing.faqs.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="font-display font-bold text-3xl text-ink text-center">Common questions</h2>
          <div className="mt-8 space-y-4">
            {landing.faqs.map((faq) => (
              <details key={faq.q} className="group border border-slate-200 rounded-2xl p-5 bg-white open:border-teal/40">
                <summary className="font-display font-bold text-ink cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <span className="text-teal text-lg font-normal group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related Treatments + CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="mb-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display font-bold text-2xl text-ink">Other treatments at SmileCare</h2>
            <Link to="/services" className="text-sm font-semibold text-teal hover:underline">View all services →</Link>
          </div>
          <div className="mt-5 grid sm:grid-cols-3 gap-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="border border-slate-200 rounded-xl p-5 bg-white hover:border-teal/50 hover:shadow-sm transition-all"
              >
                <p className="font-display font-bold text-ink">{s.name}</p>
                <p className="mt-1 text-sm text-teal font-semibold">₹{s.priceFrom.toLocaleString('en-IN')} onwards</p>
                <p className="mt-2 text-xs text-slate-500">View treatment guide →</p>
              </Link>
            ))}
          </div>
        </div>
        <CTASection />
      </section>
    </div>
  );
}
