import { useState, type FormEvent } from 'react';
import { Check, ChevronDown, Copy, ExternalLink, Phone, Send } from 'lucide-react';
import type { SiteContent } from '../data/content';
import {
  BRAND_CONTACT,
  buildBookingMessage,
  isBookingValid,
  validateBookingForm,
  type BookingFormValues,
  type BookingServiceKey,
  type BookingValidationErrors,
  type Lang,
} from '../utils/booking';

interface FaqAndContactProps {
  faqContent: SiteContent['faqSection'];
  contactContent: SiteContent['contactSection'];
  lang: Lang;
  formValues: BookingFormValues;
  onFormChange: (next: BookingFormValues) => void;
}

const SERVICE_KEYS: BookingServiceKey[] = [
  'home',
  'sofa',
  'office',
  'renovation',
  'windows',
  'carpet',
];

export function FaqAndContact({
  faqContent,
  contactContent,
  lang,
  formValues,
  onFormChange,
}: FaqAndContactProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleField = <K extends keyof BookingFormValues>(key: K, value: BookingFormValues[K]) => {
    const next = { ...formValues, [key]: value };
    onFormChange(next);
    if (key === 'name' && errors.name) {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
    if (key === 'phone' && errors.phone) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(formValues);
    setErrors(validation);
    if (!isBookingValid(validation)) {
      return;
    }
    const serviceLabel = contactContent.serviceOptions[formValues.service];
    const message = buildBookingMessage(formValues, serviceLabel, lang);
    setSubmittedMessage(message);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = submittedMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <>
      {/* FAQ Section */}
      <section className="bg-[#F8F8F5] py-20 md:py-24">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          <div className="pb-10 border-b border-[#DFE1D7]">
            <p className="text-[13px] text-[#4B5836] font-medium mb-3">{faqContent.kicker}</p>
            <h2
              className="font-display font-medium text-[#181B15] tracking-[-0.02em] leading-[1.12]"
              style={{ fontSize: 'clamp(1.9rem, 3vw, 2.6rem)' }}
            >
              {faqContent.heading}
            </h2>
          </div>

          <div className="divide-y divide-[#DFE1D7]">
            {faqContent.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5836]"
                  >
                    <span className="text-[17px] font-medium text-[#181B15] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#4B5836] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-10 text-[15px] leading-[1.7] text-[#4A5043]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Booking Section */}
      <section id="contact" className="scroll-mt-[72px] bg-white border-t border-[#DFE1D7] py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-[13px] text-[#4B5836] font-medium mb-3">{contactContent.kicker}</p>
            <h2
              className="font-display font-medium text-[#181B15] tracking-[-0.02em] leading-[1.12]"
              style={{ fontSize: 'clamp(1.9rem, 3vw, 2.75rem)' }}
            >
              {contactContent.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.68] text-[#4A5043]">
              {contactContent.subheading}
            </p>

            <div className="mt-10 divide-y divide-[#DFE1D7] border-t border-b border-[#DFE1D7]">
              <div className="py-5">
                <p className="text-[12px] text-[#666C5F]">{contactContent.phoneLabel}</p>
                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="mt-1.5 inline-block font-sans text-[26px] font-semibold tracking-tight text-[#181B15] hover:text-[#4B5836] transition-colors tabular-nums"
                >
                  {BRAND_CONTACT.phoneDisplay}
                </a>
              </div>

              <div className="py-5">
                <p className="text-[12px] text-[#666C5F]">{contactContent.addressLabel}</p>
                <p className="mt-1 text-[15px] text-[#181B15]">{contactContent.addressValue}</p>
              </div>

              <div className="py-5">
                <p className="text-[12px] text-[#666C5F]">{contactContent.hoursLabel}</p>
                <p className="mt-1 text-[15px] text-[#181B15] tabular-nums">
                  {contactContent.hoursValue}
                </p>
              </div>

              <div className="py-5">
                <p className="text-[12px] text-[#666C5F] mb-2">{contactContent.socialsLabel}</p>
                <div className="flex flex-wrap items-center gap-6 text-[14px] font-medium text-[#4B5836]">
                  <a
                    href={BRAND_CONTACT.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#2B3422] transition-colors"
                  >
                    Telegram <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#2B3422] transition-colors"
                  >
                    Instagram <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_CONTACT.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#2B3422] transition-colors"
                  >
                    Facebook <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-7 bg-[#F8F8F5] border border-[#DFE1D7] rounded-lg p-6 sm:p-8 md:p-10">
            <h3 className="font-display text-[28px] font-medium text-[#181B15] leading-tight">
              {contactContent.formTitle}
            </h3>
            <p className="mt-1.5 text-[14px] text-[#666C5F]">{contactContent.formSubtitle}</p>

            {submittedMessage ? (
              <div
                data-testid="booking-success"
                className="mt-8 bg-white border border-[#4B5836]/40 rounded-lg p-6 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-[#4B5836] text-white inline-flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="text-[17px] font-semibold text-[#181B15]">
                      {contactContent.success.title}
                    </h4>
                    <p className="mt-1 text-[14px] leading-relaxed text-[#4A5043]">
                      {contactContent.success.description}
                    </p>
                  </div>
                </div>

                <pre className="p-4 bg-[#F8F8F5] border border-[#DFE1D7] rounded-md text-[13px] leading-relaxed text-[#181B15] whitespace-pre-wrap font-sans">
                  {submittedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={BRAND_CONTACT.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-medium text-white bg-[#4B5836] hover:bg-[#3D482D] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{contactContent.success.openTelegram}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-medium text-[#181B15] bg-[#F0F1EA] hover:bg-[#E4E7DC] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#4B5836]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>
                      {copied
                        ? contactContent.success.copiedButton
                        : contactContent.success.copyButton}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="text-[13px] font-medium text-[#666C5F] hover:text-[#181B15] px-2 py-2 cursor-pointer"
                  >
                    {contactContent.success.newRequest}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[13px] font-medium text-[#181B15] mb-1.5"
                    >
                      {contactContent.fields.name}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={formValues.name}
                      onChange={(e) => handleField('name', e.target.value)}
                      placeholder={contactContent.fields.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-2.5 text-[14px] bg-white border rounded-md text-[#181B15] placeholder:text-[#8E9486] focus-visible:outline-2 focus-visible:outline-[#4B5836] ${
                        errors.name ? 'border-[#9F2D2D]' : 'border-[#DFE1D7]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#9F2D2D]">
                        {contactContent.errors.nameRequired}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-[13px] font-medium text-[#181B15] mb-1.5"
                    >
                      {contactContent.fields.phone}
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={formValues.phone}
                      onChange={(e) => handleField('phone', e.target.value)}
                      placeholder={contactContent.fields.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 text-[14px] bg-white border rounded-md text-[#181B15] placeholder:text-[#8E9486] tabular-nums focus-visible:outline-2 focus-visible:outline-[#4B5836] ${
                        errors.phone ? 'border-[#9F2D2D]' : 'border-[#DFE1D7]'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#9F2D2D]">
                        {errors.phone === 'required'
                          ? contactContent.errors.phoneRequired
                          : contactContent.errors.phoneInvalid}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-[13px] font-medium text-[#181B15] mb-1.5"
                    >
                      {contactContent.fields.service}
                    </label>
                    <select
                      id="booking-service"
                      value={formValues.service}
                      onChange={(e) =>
                        handleField('service', e.target.value as BookingServiceKey)
                      }
                      className="w-full px-3.5 pr-9 py-2.5 text-[14px] bg-white border border-[#DFE1D7] rounded-md text-[#181B15] focus-visible:outline-2 focus-visible:outline-[#4B5836]"
                    >
                      {SERVICE_KEYS.map((key) => (
                        <option key={key} value={key}>
                          {contactContent.serviceOptions[key]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[13px] font-medium text-[#181B15] mb-1.5"
                    >
                      {contactContent.fields.date}
                    </label>
                    <input
                      id="booking-date"
                      type="text"
                      value={formValues.date}
                      onChange={(e) => handleField('date', e.target.value)}
                      placeholder={contactContent.fields.datePlaceholder}
                      className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#DFE1D7] rounded-md text-[#181B15] placeholder:text-[#8E9486] focus-visible:outline-2 focus-visible:outline-[#4B5836]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-address"
                    className="block text-[13px] font-medium text-[#181B15] mb-1.5"
                  >
                    {contactContent.fields.address}
                  </label>
                  <input
                    id="booking-address"
                    type="text"
                    value={formValues.address}
                    onChange={(e) => handleField('address', e.target.value)}
                    placeholder={contactContent.fields.addressPlaceholder}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#DFE1D7] rounded-md text-[#181B15] placeholder:text-[#8E9486] focus-visible:outline-2 focus-visible:outline-[#4B5836]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-[13px] font-medium text-[#181B15] mb-1.5"
                  >
                    {contactContent.fields.notes}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={formValues.notes}
                    onChange={(e) => handleField('notes', e.target.value)}
                    placeholder={contactContent.fields.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#DFE1D7] rounded-md text-[#181B15] placeholder:text-[#8E9486] focus-visible:outline-2 focus-visible:outline-[#4B5836]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-medium text-white bg-[#4B5836] hover:bg-[#3D482D] rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5836]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{contactContent.submitTelegram}</span>
                  </button>

                  <a
                    href={BRAND_CONTACT.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[14px] font-medium text-[#181B15] border border-[#DFE1D7] bg-white hover:bg-[#F0F1EA] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#4B5836]" aria-hidden="true" />
                    <span>{contactContent.callDirect}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
