import { useEffect, useState } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import { CheckCircle2, Phone, MessageCircle, CalendarCheck, Loader2 } from 'lucide-react';
import { getAppointment } from '../services/api.js';
import { clinic, DEMO_NOTE } from '../data/clinic.js';
import { fallbackServices } from '../data/fallbackServices.js';

function getStoredLead() {
  try {
    const raw = sessionStorage.getItem('lastAppointmentLead');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function AppointmentSuccess() {
  const location = useLocation();
  const { leadId } = useParams();
  const initialLead = location.state?.lead || (!leadId ? getStoredLead() : null);
  const [lead, setLead] = useState(initialLead);
  const [error, setError] = useState('');

  useEffect(() => {
    const targetId = leadId || initialLead?.leadId;
    if (!targetId) {
      setError('We could not load your appointment details. Please call the clinic with your booking reference.');
      return;
    }
    getAppointment(targetId)
      .then((fresh) => {
        setLead(fresh);
        try { sessionStorage.setItem('lastAppointmentLead', JSON.stringify(fresh)); } catch {}
      })
      .catch(() => {
        if (!initialLead) {
          setError('We could not load your appointment details. Please call the clinic with your booking reference.');
        }
      });
  }, [leadId]);

  const serviceName = lead ? (fallbackServices.find((s) => s.slug === lead.service)?.name || lead.service) : '';

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
      <CheckCircle2 className="w-16 h-16 text-teal mx-auto" />
      <h1 className="mt-4 font-display font-bold text-3xl sm:text-4xl text-ink">Appointment request received!</h1>
      <p className="mt-3 text-slate-600">Thank you — we will call you shortly to confirm your visit. Please keep your booking reference handy.</p>

      {error && <p className="mt-6 bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 text-sm">{error}</p>}

      {!lead && !error && <p className="mt-8 flex items-center justify-center gap-2 text-slate-500"><Loader2 className="w-5 h-5 animate-spin" /> Loading your booking…</p>}

      {lead && (
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-left">
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span className="text-slate-500">Booking reference</span>
            <span className="font-display font-bold text-teal">{lead.leadId}</span>
          </div>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Name</dt><dd className="font-semibold text-ink text-right">{lead.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Service</dt><dd className="font-semibold text-ink text-right">{serviceName}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Preferred date</dt><dd className="font-semibold text-ink text-right">{lead.preferredDate}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Preferred time</dt><dd className="font-semibold text-ink text-right">{lead.preferredTime}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500">Status</dt><dd className="font-semibold text-ink text-right">{lead.status}</dd></div>
          </dl>
          <p className="mt-5 text-sm text-slate-600 bg-softblue rounded-lg px-4 py-3">Our team will call you on the number you provided to confirm your slot. If you need to change anything, just call or message us with your booking reference.</p>
        </div>
      )}

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
        <a href={clinic.phoneHref} className="inline-flex items-center justify-center gap-2 bg-teal text-white font-semibold px-6 py-3 rounded-lg"><Phone className="w-5 h-5" /> Call {clinic.phoneDisplay}</a>
        <a href={clinic.whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-slate-300 text-ink font-semibold px-6 py-3 rounded-lg"><MessageCircle className="w-5 h-5 text-teal" /> WhatsApp us</a>
      </div>
      <p className="mt-3 text-xs text-slate-500">{DEMO_NOTE}</p>
      <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline"><CalendarCheck className="w-4 h-4" /> Back to home</Link>
    </div>
  );
}
