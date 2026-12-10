import { Star, Quote } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <figure className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col">
      <Quote className="w-6 h-6 text-teal" />
      <div className="flex gap-0.5 mt-3" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <blockquote className="mt-3 text-sm text-slate-700 leading-relaxed flex-1">“{testimonial.text}”</blockquote>
      <figcaption className="mt-4 pt-4 border-t border-slate-100">
        <p className="font-semibold text-ink text-sm">{testimonial.name}</p>
        <p className="text-xs text-slate-500">{testimonial.treatment}</p>
      </figcaption>
    </figure>
  );
}
