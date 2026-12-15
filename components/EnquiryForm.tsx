
'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

const stepNames = [
  'Project type',
  'Project details',
  'Budget & timeline',
  'Your details',
];

type Fields = {
  type: string;
  size: string;
  location: string;
  requirements: string;
  style: string;
  budget: string;
  start: string;
  extra: string;
  name: string;
  phone: string;
  email: string;
  contact: string;
  consent: boolean;
};

const initial: Fields = {
  type: '',
  size: '',
  location: '',
  requirements: '',
  style: '',
  budget: '',
  start: '',
  extra: '',
  name: '',
  phone: '',
  email: '',
  contact: 'Email',
  consent: false,
};

export default function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [fields, setFields] = useState<Fields>(initial);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (key: keyof Fields, value: string | boolean) =>
    setFields((p) => ({ ...p, [key]: value }));

  const validate = () => {
    if (step === 0 && !fields.type) {
      return 'Please select a project type.';
    }

    if (
      step === 1 &&
      (!fields.location.trim() || !fields.requirements.trim())
    ) {
      return 'Please add your location and a short description of your requirements.';
    }

    if (
      step === 3 &&
      (
        !fields.name.trim() ||
        !fields.phone.trim() ||
        !fields.email.trim() ||
        !fields.consent
      )
    ) {
      return 'Please complete your contact details and consent.';
    }

    return '';
  };

  const next = () => {
    const e = validate();

    if (e) {
      setError(e);
      return;
    }

    setError('');
    setStep((s) => Math.min(3, s + 1));
  };

  // WhatsApp enquiry submission
  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    const issue = validate();

    if (issue) {
      setError(issue);
      return;
    }

    setSending(true);
    setError('');

    const whatsappNumber = '91XXXXXXXXXX';

    const message = `
*NEW PROJECT ENQUIRY - FERRWUD*

*PROJECT DETAILS*

Project Type: ${fields.type}
Location: ${fields.location}
Property Size: ${fields.size || 'Not specified'}
Requirements: ${fields.requirements}
Design Style: ${fields.style || 'Not specified'}

*BUDGET & TIMELINE*

Budget: ${fields.budget || 'Not specified'}
Preferred Start: ${fields.start || 'Not specified'}
Additional Details: ${fields.extra || 'None'}

*CLIENT DETAILS*

Name: ${fields.name}
Phone: ${fields.phone}
Email: ${fields.email}
Preferred Contact: ${fields.contact}

Consent: ${fields.consent ? 'Yes' : 'No'}

Sent through FERRWUD website.
`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, '_blank', 'noopener,noreferrer');

    setSending(false);
    setSuccess(true);
  };

  const input = (
    label: string,
    key: keyof Fields,
    placeholder: string,
    type = 'text',
    required = false
  ) => (
    <div className="field">
      <label htmlFor={key}>
        {label}
        {required ? ' *' : ''}
      </label>

      <input
        id={key}
        type={type}
        value={String(fields[key])}
        placeholder={placeholder}
        onChange={(e) => update(key, e.target.value)}
        required={required}
      />
    </div>
  );

  return (
    <div className="form-shell">
      <aside className="form-aside">
        <span className="eyebrow">LET'S BEGIN WITH YOU</span>

        <h2>Every good space starts with a conversation.</h2>

        <p>
          Tell us a little about what you have in mind. The more you share,
          the better we can understand your starting point.
        </p>

        {stepNames.map((s, i) => (
          <div
            className={`form-step ${i === step ? 'active' : ''}`}
            key={s}
          >
            <span>{i < step ? '✓' : `0${i + 1}`}</span>
            {s}
          </div>
        ))}
      </aside>

      <form
        className="enquiry-form"
        onSubmit={submit}
        noValidate
      >
        <div className="form-progress">
          <span style={{ width: `${(step + 1) * 25}%` }} />
        </div>

        {success ? (
          <div className="form-success">
            <CheckCircle2 size={42} />

            <h2>Thank you for reaching out.</h2>

            <p>
              WhatsApp has been opened with your enquiry details.
              Please press Send in WhatsApp to share your enquiry
              with the FERRWUD team.
            </p>

            <button
              type="button"
              className="button"
              onClick={() => {
                setFields(initial);
                setStep(0);
                setSuccess(false);
              }}
            >
              Submit another enquiry
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">
              STEP 0{step + 1} / 04
            </span>

            <h2>
              {
                [
                  'What would you like to design?',
                  'Tell us about your space.',
                  'Budget and timing.',
                  'How can we reach you?',
                ][step]
              }
            </h2>

            <p className="form-subtitle">
              Fields marked * are required.
            </p>

            {step === 0 && (
              <div className="field-grid">
                {[
                  'Apartment',
                  'Villa',
                  'Independent House',
                  'Office',
                  'Retail or Commercial Space',
                  'Café or Restaurant',
                  'Other',
                ].map((x) => (
                  <label className="choice-option" key={x}>
                    <input
                      type="radio"
                      name="type"
                      checked={fields.type === x}
                      onChange={() => update('type', x)}
                    />
                    <span>{x}</span>
                  </label>
                ))}
              </div>
            )}

            {step === 1 && (
              <div className="field-grid">
                {input(
                  'Property location',
                  'location',
                  'City or neighbourhood',
                  'text',
                  true
                )}

                {input(
                  'Approximate property size',
                  'size',
                  'e.g. 1,500 sq. ft.'
                )}

                <div className="field full">
                  <label htmlFor="requirements">
                    What are you looking for? *
                  </label>

                  <textarea
                    id="requirements"
                    value={fields.requirements}
                    onChange={(e) =>
                      update('requirements', e.target.value)
                    }
                    placeholder="Rooms, needs, existing challenges…"
                  />
                </div>

                <div className="field full">
                  <label htmlFor="style">
                    Preferred design style
                  </label>

                  <select
                    id="style"
                    value={fields.style}
                    onChange={(e) =>
                      update('style', e.target.value)
                    }
                  >
                    <option value="">
                      Choose if you have a preference
                    </option>

                    {[
                      'Warm minimal',
                      'Contemporary',
                      'Traditional fusion',
                      'Modern luxury',
                      'Natural / earthy',
                      'Not sure yet',
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="field-grid">
                <div className="field">
                  <label htmlFor="budget">
                    Indicative budget
                  </label>

                  <select
                    id="budget"
                    value={fields.budget}
                    onChange={(e) =>
                      update('budget', e.target.value)
                    }
                  >
                    <option value="">Select a range</option>

                    {[
                      'To be discussed',
                      'Under ₹5 lakh',
                      '₹5–10 lakh',
                      '₹10–20 lakh',
                      '₹20–40 lakh',
                      '₹40 lakh+',
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>

                  <small>
                    Ranges are starter placeholders; confirm before launch.
                  </small>
                </div>

                <div className="field">
                  <label htmlFor="start">
                    Preferred start
                  </label>

                  <select
                    id="start"
                    value={fields.start}
                    onChange={(e) =>
                      update('start', e.target.value)
                    }
                  >
                    <option value="">Select a timeline</option>

                    {[
                      'As soon as possible',
                      'Within 1–3 months',
                      'Within 3–6 months',
                      'More than 6 months',
                      'Just exploring',
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </div>

                <div className="field full">
                  <label htmlFor="extra">
                    Anything else we should know?
                  </label>

                  <textarea
                    id="extra"
                    value={fields.extra}
                    onChange={(e) =>
                      update('extra', e.target.value)
                    }
                    placeholder="Share any other details…"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="field-grid">
                {input(
                  'Full name',
                  'name',
                  'Your name',
                  'text',
                  true
                )}

                {input(
                  'Phone number',
                  'phone',
                  'Your phone number',
                  'tel',
                  true
                )}

                {input(
                  'Email address',
                  'email',
                  'you@example.com',
                  'email',
                  true
                )}

                <div className="field">
                  <label htmlFor="contact">
                    Preferred contact method
                  </label>

                  <select
                    id="contact"
                    value={fields.contact}
                    onChange={(e) =>
                      update('contact', e.target.value)
                    }
                  >
                    <option>Email</option>
                    <option>Phone</option>
                    <option>WhatsApp (if configured)</option>
                  </select>
                </div>

                <label className="consent-option">
                  <input
                    type="checkbox"
                    checked={fields.consent}
                    onChange={(e) =>
                      update('consent', e.target.checked)
                    }
                  />

                  <span>
                    I agree to be contacted about this enquiry and
                    understand my details will be used to respond
                    to my request. *
                  </span>
                </label>
              </div>
            )}

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <div className="form-actions">
              {step > 0 ? (
                <button
                  type="button"
                  className="button-outline"
                  onClick={() => {
                    setStep((s) => s - 1);
                    setError('');
                  }}
                >
                  <ArrowLeft size={14} />
                  Previous
                </button>
              ) : (
                <span />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  className="button"
                  onClick={next}
                >
                  Continue
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  type="submit"
                  className="button"
                  disabled={sending}
                >
                  {sending ? 'Opening WhatsApp…' : 'Send enquiry'}
                  <ArrowRight size={15} />
                </button>
              )}
            </div>
          </>
        )}
      </form>
    </div>
  );
}
