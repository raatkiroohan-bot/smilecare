import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { sendContactMessage } from '../services/api.js';
import { clinic, DEMO_NOTE } from '../data/clinic.js';
import Toast from '../components/Toast.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function setField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    setSubmitError('');
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Please enter a valid email address.';
    if (!/^(?:\+91|91|0)?[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) e.phone = 'Please enter a valid 10-digit Indian mobile number.';
    if (form.message.trim().length < 5) e.message = 'Please write your message.';
    setErrors(e);
    if (Object.keys(e).length) return;
    setSubmitting(true);
    try {
      await sendContactMessage(form);
      setSent(true);
    } catch (err) {
      if (err.errors) setErrors(err.errors);
      setSubmitError(err.message || 'Could not send your message. Please try again or call us.');
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls = (hasErr) => `w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal ${hasErr ? 'border-red-400' : 'border-slate-300'}`;
  const errText = (key) => errors[key] ? <p className="mt-1 text-xs text-red-600">{errors[key]}</p> : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display font-bold text-4xl text-ink">Contact us</h1>
      <p className="mt-3 text-slate-600 max-w-2xl">Questions about a treatment, pricing or an appointment? Call, WhatsApp or send us a message — we usually reply within working hours.</p>
      <div className="mt-5 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-900">
        <strong>Demo contact details for portfolio purposes.</strong> The address, phone number, WhatsApp link and email on this page are fictional demo details — this is a portfolio project, not a real clinic.
      </div>

      <div className="mt-8 grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="border border-slate-200 rounded-2xl p-6 space-y-4 text-sm">
            <p className="flex gap-3"><MapPin className="w-5 h-5 text-teal shrink-0" /><span><strong className="text-ink">SmileCare Dental Clinic</strong><br />{clinic.address}</span></p>
            <p className="flex gap-3"><Phone className="w-5 h-5 text-teal shrink-0" /><span><a href={clinic.phoneHref} className="font-semibold text-teal">{clinic.phoneDisplay}</a> (demo) — tap to call</span></p>
            <p className="flex gap-3"><Mail className="w-5 h-5 text-teal shrink-0" /><span><a href={`mailto:${clinic.email}`} className="font-semibold text-teal">{clinic.email}</a> (demo)</span></p>
            <p className="flex gap-3"><MessageCircle className="w-5 h-5 text-teal shrink-0" /><span><a href={clinic.whatsappLink} target="_blank" rel="noreferrer" className="font-semibold text-teal">Chat on WhatsApp</a> (demo) — message prefilled for you</span></p>
          </div>

          <div className="border border-slate-200 rounded-2xl p-6">
            <h2 className="font-display font-bold text-lg text-ink flex items-center gap-2"><Clock className="w-5 h-5 text-teal" /> Opening hours</h2>
            <table className="mt-4 w-full text-sm">
              <tbody>
                {clinic.hours.map((h) => (
                  <tr key={h.days} className="border-t border-slate-100">
                    <td className="py-2.5 text-slate-600">{h.days}</td>
                    <td className="py-2.5 text-right font-medium text-ink">{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-softblue p-6 sm:p-8 text-center">
            <MapPin className="w-8 h-8 text-teal mx-auto" />
            <h2 className="mt-3 font-display font-bold text-lg text-ink">Find us in Sector 70, Mohali</h2>
            <p className="mt-2 text-sm text-slate-600">{clinic.address}</p>
            <p className="mt-1 text-xs text-slate-500">Map is a styled placeholder in this demo build.</p>
            <a href={clinic.mapsLink} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 bg-teal text-white font-semibold text-sm px-5 py-3 rounded-lg">Open in Google Maps</a>
          </div>
        </div>

        <div>
          {sent ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
              <CheckCircle2 className="w-14 h-14 text-teal mx-auto" />
              <h2 className="mt-4 font-display font-bold text-2xl text-ink">Message sent!</h2>
              <p className="mt-2 text-slate-600 text-sm">Thank you for reaching out. Our team will get back to you during working hours.</p>
              <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', message: '' }); }} className="mt-6 text-sm font-semibold text-teal hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display font-bold text-xl text-ink">Send us a message</h2>
              <Toast message={submitError} />
              <div>
                <label htmlFor="c-name" className="block text-sm font-semibold text-ink mb-1.5">Full name *</label>
                <input id="c-name" value={form.name} onChange={(e) => setField('name', e.target.value)} className={inputCls(errors.name)} placeholder="e.g. Aman Verma" />
                {errText('name')}
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-email" className="block text-sm font-semibold text-ink mb-1.5">Email *</label>
                  <input id="c-email" type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} className={inputCls(errors.email)} placeholder="you@example.com" />
                  {errText('email')}
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-sm font-semibold text-ink mb-1.5">Mobile *</label>
                  <input id="c-phone" type="tel" value={form.phone} onChange={(e) => setField('phone', e.target.value)} className={inputCls(errors.phone)} placeholder="98765 43210" />
                  {errText('phone')}
                </div>
              </div>
              <div>
                <label htmlFor="c-message" className="block text-sm font-semibold text-ink mb-1.5">Message *</label>
                <textarea id="c-message" rows={5} value={form.message} onChange={(e) => setField('message', e.target.value)} className={inputCls(errors.message)} placeholder="How can we help?" />
                {errText('message')}
              </div>
              <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark disabled:opacity-60 text-white font-semibold px-6 py-3.5 rounded-lg">
                {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                {submitting ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
