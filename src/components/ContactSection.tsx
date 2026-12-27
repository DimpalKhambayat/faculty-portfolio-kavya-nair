import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/profileData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please include a brief subject line.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a short message before submitting.';
  } else if (values.message.trim().length < 15) {
    errors.message = 'Please share at least 15 characters so your inquiry is clear.';
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormValues | null>(null);
  const [linkedInNoteVisible, setLinkedInNoteVisible] = useState(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedRecord(null);
      return;
    }

    setErrors({});
    setSubmittedRecord({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <section id="contact" className="bg-[#FFFFFF] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#9A553A] mb-2">06 · Contact</p>
              <h2 className="font-display text-3xl sm:text-[2.25rem] font-semibold leading-[1.15] text-[#302B28] [text-wrap:balance]">
                Let’s connect about teaching, projects, or student guidance.
              </h2>
              <p className="mt-4 text-[15px] text-[#5C544E] leading-[1.7]">
                The details below represent fictional contact information for Ms. Kavya
                Nair at Asterion Institute of Technology.
              </p>
            </div>

            <div className="divide-y divide-[#302B28]/10 border-y border-[#302B28]/10">
              <div className="py-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F8F3EC] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#9A553A]" strokeWidth={1.8} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#5C544E] mb-0.5">
                    Email (Fictional)
                  </p>
                  <p className="text-[15px] font-medium text-[#302B28] break-all">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F8F3EC] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#9A553A]" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#5C544E] mb-0.5">
                    Academic Office (Illustrative)
                  </p>
                  <p className="text-[15px] font-medium text-[#302B28] leading-snug">
                    {CONTACT_INFO.office}
                  </p>
                  <p className="text-sm text-[#5C544E] mt-1">{CONTACT_INFO.institution}</p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F8F3EC] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#9A553A]" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#5C544E] mb-0.5">
                    Illustrative Office Hours
                  </p>
                  <p className="text-[15px] font-medium text-[#302B28]">
                    {CONTACT_INFO.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setLinkedInNoteVisible((prev) => !prev)}
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full border border-[#302B28]/18 text-sm font-medium text-[#302B28] hover:border-[#9A553A] hover:text-[#9A553A] transition-colors cursor-pointer"
                aria-expanded={linkedInNoteVisible}
              >
                <Linkedin className="w-4 h-4 text-[#9A553A]" />
                <span>LinkedIn Profile (Illustrative)</span>
              </button>

              {linkedInNoteVisible && (
                <p
                  role="status"
                  className="text-xs sm:text-[13px] text-[#5C544E] bg-[#F8F3EC] rounded-xl p-3.5 border border-[#302B28]/10 leading-relaxed"
                >
                  Because Ms. Kavya Nair is a fictional faculty persona, no live LinkedIn
                  account is attached. All portfolio developer links are provided in the
                  footer below.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F8F3EC] border border-[#302B28]/10 p-6 sm:p-9">
              <div className="flex items-start gap-3 rounded-xl bg-[#E9EEE5] border border-[#A5B49B]/55 p-4 mb-7">
                <Info className="w-4 h-4 text-[#302B28] shrink-0 mt-0.5" strokeWidth={1.8} />
                <p className="text-xs sm:text-[13px] text-[#302B28] leading-relaxed">
                  <strong>Demonstration Form Only:</strong> This contact form validates
                  your input on the client side and displays a confirmation preview. It
                  does not actually send emails or transmit data externally.
                </p>
              </div>

              {submittedRecord && (
                <div
                  role="status"
                  className="mb-7 rounded-xl bg-[#FFFFFF] border border-[#A5B49B] p-5 space-y-2"
                >
                  <div className="flex items-center gap-2 text-[#302B28] font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#9A553A]" />
                    <span>Validation Successful — Demo Preview Recorded</span>
                  </div>
                  <p className="text-sm text-[#5C544E] leading-relaxed">
                    Thank you, <strong className="text-[#302B28]">{submittedRecord.name}</strong>.
                    Your message titled “{submittedRecord.subject}” passed client-side
                    validation. Remember, no email was actually sent from this fictional
                    demonstration page.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#302B28] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Aarav Deshmukh"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full rounded-xl bg-[#FFFFFF] px-4 py-3 text-[15px] text-[#302B28] placeholder:text-[#5C544E]/55 border transition-colors ${
                        errors.name
                          ? 'border-[#9A553A]'
                          : 'border-[#302B28]/15 focus:border-[#9A553A]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9A553A]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#302B28] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="student@example.edu"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full rounded-xl bg-[#FFFFFF] px-4 py-3 text-[15px] text-[#302B28] placeholder:text-[#5C544E]/55 border transition-colors ${
                        errors.email
                          ? 'border-[#9A553A]'
                          : 'border-[#302B28]/15 focus:border-[#9A553A]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9A553A]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#302B28] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Academic guidance or mini-project inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`w-full rounded-xl bg-[#FFFFFF] px-4 py-3 text-[15px] text-[#302B28] placeholder:text-[#5C544E]/55 border transition-colors ${
                      errors.subject
                        ? 'border-[#9A553A]'
                        : 'border-[#302B28]/15 focus:border-[#9A553A]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9A553A]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#302B28] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Write your question or note here..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full rounded-xl bg-[#FFFFFF] px-4 py-3 text-[15px] text-[#302B28] placeholder:text-[#5C544E]/55 border transition-colors resize-y ${
                      errors.message
                        ? 'border-[#9A553A]'
                        : 'border-[#302B28]/15 focus:border-[#9A553A]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9A553A]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9A553A] text-[#FFFFFF] text-sm font-medium hover:bg-[#302B28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Validate &amp; Submit Demo Message</span>
                  </button>

                  <span className="text-xs text-[#5C544E]">
                    No emails are sent by this form.
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
