import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { CalendarCheck, Phone, MessageCircle, Loader2 } from 'lucide-react';
import { createAppointment, getServices } from '../services/api.js';
import { fallbackServices } from '../data/fallbackServices.js';
import { clinic, DEMO_NOTE } from '../data/clinic.js';
import Toast from '../components/Toast.jsx';

const TIME_SLOTS = ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'];

export default function BookAppointment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [services, setServices] = useState(fallbackServices);
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    service: searchParams.get('service') || '',
    preferredDate: '', preferredTime: '', message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getServices().then(setServices).catch(() => setServices(fallbackServices));
  }, []);

  const today = new Date().toISOString().split('T')[0];

  function setField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  }

  function validate() {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Please enter a valid email address.';
    if (!/^(?:\+91|91|0)?[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) e.phone = 'Please enter a valid 10-digit Indian mobile number.';
    if (!form.service) e.service = 'Please choose a service.';
    if (!form.preferredDate) e.preferredDate = 'Please choose a date.';
    else if (form.preferredDate < today) e.preferredDate = 'Please choose today or a future date.';
    if (!form.preferredTime) e.preferredTime = 'Please choose a preferred time.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    setSubmitError('');
    if (!validate()) return;
    setSubmitting(true);
    try {
      const lead = await createAppointment(form);
      sessionStorage.setItem('lastAppointmentLead', JSON.stringify(lead));
      navigate('/appointment-success', { state: { lead } });
    } catch (err) {
      if (err.errors) setErrors(err.errors);
      setSubmitError(err.message || 'Could not book your appointment. Please try again or call us.');
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls = (hasErr) => `w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal ${hasErr ? 'border-red-400' : 'border-slate-300'}`;
  const errText = (key) => errors[key] ? <p className="mt-1 text-xs text-red-600">{errors[key]}</p> : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display font-bold text-4xl text-ink">Book an appointment</h1>
      <p className="mt-3 text-slate-600 max-w-2xl">Fill in your details and we will call you to confirm your slot. No advance payment needed.</p>

      <div className="mt-8 grid lg:grid-cols-3 gap-8">
        <form onSubmit={onSubmit} noValidate className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <Toast message={submitError} />
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-ink mb-1.5">Full name *</label>
              <input id="name" value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="e.g. Aman Verma" className={inputCls(errors.name)} />
              {errText('name')}
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-ink mb-1.5">Mobile number *</label>
              <input id="phone" type="tel" value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="98765 43210" className={inputCls(errors.phone)} />
              {errText('phone')}
            </div>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1.5">Email *</label>
            <input id="email" type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder="you@example.com" className={inputCls(errors.email)} />
            {errText('email')}
          </div>
          <div>
            <label htmlFor="service" className="block text-sm font-semibold text-ink mb-1.5">Service *</label>
            <select id="service" value={form.service} onChange={(e) => setField('service', e.target.value)} className={inputCls(errors.service)}>
              <option value="">Choose a service…</option>
              {services.map((s) => <option key={s.slug} value={s.slug}>{s.name} — from ₹{s.priceFrom.toLocaleString('en-IN')}</option>)}
            </select>
            {errText('service')}
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="preferredDate" className="block text-sm font-semibold text-ink mb-1.5">Preferred date *</label>
              <input id="preferredDate" type="date" min={today} value={form.preferredDate} onChange={(e) => setField('preferredDate', e.target.value)} className={inputCls(errors.preferredDate)} />
              {errText('preferredDate')}
            </div>
            <div>
              <label htmlFor="preferredTime" className="block text-sm font-semibold text-ink mb-1.5">Preferred time *</label>
              <select id="preferredTime" value={form.preferredTime} onChange={(e) => setField('preferredTime', e.target.value)} className={inputCls(errors.preferredTime)}>
                <option value="">Choose a time…</option>
                {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              {errText('preferredTime')}
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-ink mb-1.5">Anything we should know? (optional)</label>
            <textarea id="message" rows={4} value={form.message} onChange={(e) => setField('message', e.target.value)} placeholder="e.g. Mild pain in lower molar for 3 days." className={inputCls(false)} />
          </div>
          <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark disabled:opacity-60 text-white font-semibold px-6 py-3.5 rounded-lg">
            {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <CalendarCheck className="w-5 h-5" />}
            {submitting ? 'Booking…' : 'Confirm Appointment Request'}
          </button>
          <p className="text-xs text-slate-500 text-center">By submitting, you agree that the clinic may call or message you about this appointment.</p>
        </form>

        <aside className="space-y-6">
          <div className="bg-softblue rounded-2xl p-6">
            <h2 className="font-display font-bold text-lg text-ink">Prefer to talk?</h2>
            <p className="mt-2 text-sm text-slate-600">Call us directly and we will book your slot on the phone.</p>
            <a href={clinic.phoneHref} className="mt-4 flex items-center justify-center gap-2 bg-teal text-white font-semibold text-sm px-4 py-3 rounded-lg"><Phone className="w-4 h-4" /> {clinic.phoneDisplay}</a>
            <a href={clinic.whatsappLink} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 bg-white border border-slate-300 text-ink font-semibold text-sm px-4 py-3 rounded-lg"><MessageCircle className="w-4 h-4 text-teal" /> WhatsApp us</a>
            <p className="mt-3 text-xs text-slate-500">{DEMO_NOTE} The phone and WhatsApp details are demo details.</p>
          </div>
          <div className="border border-slate-200 rounded-2xl p-6">
            <h2 className="font-display font-bold text-lg text-ink">Opening hours</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {clinic.hours.map((h) => <li key={h.days} className="flex justify-between gap-2"><span>{h.days}</span><span className="font-medium text-ink text-right">{h.time}</span></li>)}
            </ul>
            <p className="mt-4 text-sm text-slate-600">{clinic.address}</p>
            <Link to="/contact" className="mt-2 inline-block text-sm font-semibold text-teal hover:underline">View on map →</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
