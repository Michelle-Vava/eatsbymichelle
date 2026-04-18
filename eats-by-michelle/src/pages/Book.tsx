import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';

type ServiceType = 'meal-prep' | 'event-catering' | 'unsure';

interface FormData {
  service: ServiceType | '';
  name: string;
  email: string;
  phone: string;
  date: string;
  people: string;
  message: string;
}

const EMPTY_FORM: FormData = {
  service: '', name: '', email: '', phone: '', date: '', people: '', message: '',
};

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const MIN_DATE = tomorrow.toISOString().split('T')[0];

export default function Book() {
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '3fac2732-738a-475f-a28a-2af34601d3c0',
          subject: `New booking request — ${form.service} — ${form.name}`,
          name: form.name,
          email: form.email,
          phone: form.phone || 'Not provided',
          service: form.service,
          preferred_date: form.date || 'Not specified',
          guests: form.people || 'N/A',
          message: form.message || 'None',
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError('Something went wrong. Please try again or text me directly.');
      }
    } catch {
      setError('Could not send your request. Please text me at 902-318-8172.');
    } finally {
      setSubmitting(false);
    }
  };

  const canSubmit = form.service && form.name && form.email && !submitting;

  if (submitted) {
    return (
      <>
        <Helmet>
          <title>Request Sent — Eats by Michelle</title>
        </Helmet>
        <div className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-neutral-900 mb-4">
              Request received!
            </h1>
            <p className="text-neutral-600 mb-3">
              I'll reach back out within 24 hours to confirm availability and get everything sorted.
            </p>
            <p className="text-neutral-500 text-sm mb-10">
              Need a faster response? Text me at{' '}
              <a href="tel:9023188172" className="text-orange-600 font-medium hover:underline">
                902-318-8172
              </a>
              .
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-medium rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-md"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Book a Service — Eats by Michelle</title>
        <meta
          name="description"
          content="Book meal prep or event catering with Eats by Michelle in Halifax, NS. Fill in the form and get a response within 24 hours."
        />
      </Helmet>

      <div className="min-h-screen pt-28 pb-24 px-4">
        <div className="max-w-xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>

          <h1 className="text-4xl font-serif font-bold text-neutral-900 mb-2">
            Book a Service
          </h1>
          <p className="text-neutral-500 mb-10">
            Fill in the details below — I'll get back to you within 24 hours.
          </p>

          <form onSubmit={handleSubmit} className="space-y-7">

            {/* Service selection */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-3">
                What are you looking for? <span className="text-red-400">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { value: 'meal-prep',       label: 'Meal Prep',       desc: 'Weekly meals, prepped & ready' },
                  { value: 'event-catering',  label: 'Event Catering',  desc: 'Dinner parties & special events' },
                  { value: 'unsure',          label: 'Not sure yet',    desc: "Let's figure it out together" },
                ].map(({ value, label, desc }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, service: value as ServiceType }))}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      form.service === value
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-neutral-200 hover:border-orange-300 bg-white'
                    }`}
                  >
                    <div className="font-medium text-neutral-900 text-sm">{label}</div>
                    <div className="text-xs text-neutral-400 mt-0.5">{desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Name + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                  Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={set('name')}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-neutral-900 placeholder:text-neutral-400 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                  Phone <span className="text-neutral-400 font-normal">(optional)</span>
                </label>
                <input
                  type="tel"
                  placeholder="902-xxx-xxxx"
                  value={form.phone}
                  onChange={set('phone')}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-neutral-900 placeholder:text-neutral-400 bg-white"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="you@email.com"
                value={form.email}
                onChange={set('email')}
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-neutral-900 placeholder:text-neutral-400 bg-white"
              />
            </div>

            {/* Date + Guests (guests only for event catering) */}
            <div className={`grid gap-4 ${form.service === 'event-catering' ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                  Preferred Date <span className="text-neutral-400 font-normal">(optional)</span>
                </label>
                <input
                  type="date"
                  min={MIN_DATE}
                  value={form.date}
                  onChange={set('date')}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-neutral-900 bg-white"
                />
              </div>
              {form.service === 'event-catering' && (
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    min={1}
                    placeholder="e.g. 8"
                    value={form.people}
                    onChange={set('people')}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-neutral-900 placeholder:text-neutral-400 bg-white"
                  />
                </div>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                Tell me more{' '}
                <span className="text-neutral-400 font-normal">(optional)</span>
              </label>
              <textarea
                rows={4}
                placeholder="Flavours you love, dietary restrictions, occasion, anything else I should know..."
                value={form.message}
                onChange={set('message')}
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all resize-none text-neutral-900 placeholder:text-neutral-400 bg-white"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm bg-red-50 px-4 py-3 rounded-xl">{error}</p>
            )}

            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-medium rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-md hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed text-base"
            >
              {submitting ? 'Sending...' : 'Send Booking Request'}
            </button>

            <p className="text-center text-sm text-neutral-400 pb-2">
              Or reach me directly —{' '}
              <a href="tel:9023188172" className="text-orange-600 hover:underline">
                902-318-8172
              </a>{' '}
              ·{' '}
              <a
                href="https://instagram.com/eats.bymichelle"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 hover:underline"
              >
                @eats.bymichelle
              </a>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
