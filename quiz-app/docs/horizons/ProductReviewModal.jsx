// Formulario de reseña para los enlaces que manda Hostinger después de una compra:
//   /product/<slug>?rating=4&open-modal=EcommerceSubmitReviewModal&reviewerName=...&reviewerEmail=...&reviewToken=...
// Archivo sugerido: src/components/ProductReviewModal.jsx
// Se monta dentro de la página de producto: <ProductReviewModal product={product} />
import React, { useEffect, useState } from 'react';
import { Star, X, Loader2, CheckCircle2 } from 'lucide-react';

const API = 'https://api-ecommerce.hostinger.com/v2';
const CHANNEL = 'scha_01M487HRJSRD48S35MNHZRXVPE';
const MODAL = 'EcommerceSubmitReviewModal';

function readParams() {
  const q = new URLSearchParams(window.location.search);
  if (q.get('open-modal') !== MODAL) return null;
  const r = parseInt(q.get('rating'), 10);
  return {
    rating: r >= 1 && r <= 5 ? r : 0,
    name: q.get('reviewerName') || '',
    email: q.get('reviewerEmail') || '',
    token: q.get('reviewToken') || '',
  };
}

function clearParams() {
  const url = new URL(window.location.href);
  ['open-modal', 'rating', 'reviewerName', 'reviewerEmail', 'reviewToken'].forEach((k) => url.searchParams.delete(k));
  window.history.replaceState(null, '', url.pathname + url.search + url.hash);
}

export default function ProductReviewModal({ product }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ rating: 0, name: '', email: '', token: '', comment: '' });
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [error, setError] = useState('');

  useEffect(() => {
    const p = readParams();
    if (p) { setForm((f) => ({ ...f, ...p })); setOpen(true); }
  }, []);

  const close = () => { setOpen(false); clearParams(); };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.rating) return setError('Elige de 1 a 5 estrellas.');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Escribe un correo válido.');
    setStatus('sending'); setError('');
    const body = { rating: form.rating, email: form.email.trim(), reviewer_name: form.name.trim(), comment: form.comment.trim() };
    if (form.token) body.verification_token = form.token.slice(0, 64);
    try {
      const r = await fetch(`${API}/channels/${CHANNEL}/products/${encodeURIComponent(product.id)}/reviews`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      if (r.status === 201) { setStatus('done'); clearParams(); return; }
      const msg = {
        409: 'Ya habías dejado una reseña para este programa. ¡Gracias!',
        403: 'Las reseñas no están activas en la tienda en este momento.',
        400: 'Revisa los datos e inténtalo de nuevo.',
      }[r.status] || 'No pudimos enviar tu reseña. Inténtalo de nuevo.';
      setStatus(r.status === 409 ? 'done' : 'error'); setError(msg);
    } catch {
      setStatus('error'); setError('No pudimos enviar tu reseña. Revisa tu conexión.');
    }
  };

  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="review-title">
      <div className="relative w-full max-w-md rounded-2xl bg-background p-6 shadow-xl">
        <button type="button" onClick={close} aria-label="Cerrar" className="absolute right-3 top-3 rounded-full p-1 text-muted-foreground hover:bg-muted">
          <X className="h-5 w-5" />
        </button>

        {status === 'done' ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-primary" />
            <h2 id="review-title" className="text-xl font-semibold">¡Gracias por tu opinión!</h2>
            <p className="mt-2 text-sm text-muted-foreground">{error || 'Tu reseña se publicará en cuanto la revisemos.'}</p>
            <button type="button" onClick={close} className="mt-5 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground">Cerrar</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div className="flex items-center gap-3">
              {product.image && <img src={product.image} alt="" className="h-14 w-14 rounded-lg object-cover" />}
              <div>
                <h2 id="review-title" className="text-lg font-semibold leading-tight">¿Qué te pareció?</h2>
                <p className="text-sm text-muted-foreground">{product.title}</p>
              </div>
            </div>

            <div className="flex gap-1" onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="Calificación">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={form.rating === n} aria-label={`${n} de 5`}
                  onMouseEnter={() => setHover(n)} onClick={() => setForm((f) => ({ ...f, rating: n }))}>
                  <Star className={`h-8 w-8 ${(hover || form.rating) >= n ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/40'}`} />
                </button>
              ))}
            </div>

            <label className="block text-sm">
              <span className="font-medium">Nombre</span>
              <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} maxLength={255}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" />
            </label>
            <label className="block text-sm">
              <span className="font-medium">Correo</span>
              <input type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} maxLength={254}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" />
            </label>
            <label className="block text-sm">
              <span className="font-medium">Comentario (opcional)</span>
              <textarea rows={4} value={form.comment} onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))} maxLength={1000}
                placeholder="¿Qué fue lo más útil? ¿A quién se lo recomendarías?"
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" />
            </label>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <button type="submit" disabled={status === 'sending'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-medium text-primary-foreground disabled:opacity-60">
              {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" />} Enviar reseña
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
