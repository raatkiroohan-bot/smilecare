import { Award } from 'lucide-react';

export default function DentistCard({ dentist }) {
  return (
    <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
      <img src={dentist.photo} alt={dentist.name} className="w-full h-64 object-cover object-top" loading="lazy" />
      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-ink">{dentist.name}</h3>
        <p className="text-sm font-semibold text-teal mt-1">{dentist.qualification}</p>
        <p className="mt-2 flex items-center gap-2 text-sm text-slate-600"><Award className="w-4 h-4 text-teal" /> {dentist.experience} · {dentist.focus}</p>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed">{dentist.bio}</p>
      </div>
    </article>
  );
}
