import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import { COMPANY_CONFIG, SERVICES, StaticProduct } from '../data/catalog';
import { Button } from '../components/Button';

const TOPIC_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Product Catalogue Enquiry',
  'General Enquiry',
];

const WHATSAPP_RETURN_KEY = 'nova-whatsapp-enquiry-pending';

const COUNTRY_CODES = [
  { country: 'India', code: '+91', flag: '🇮🇳' },
  { country: 'United States / Canada', code: '+1', flag: '🇺🇸' },
  { country: 'United Kingdom', code: '+44', flag: '🇬🇧' },
  { country: 'United Arab Emirates', code: '+971', flag: '🇦🇪' },
  { country: 'Australia', code: '+61', flag: '🇦🇺' },
  { country: 'Singapore', code: '+65', flag: '🇸🇬' },
  { country: 'Saudi Arabia', code: '+966', flag: '🇸🇦' },
  { country: 'Qatar', code: '+974', flag: '🇶🇦' },
  { country: 'Oman', code: '+968', flag: '🇴🇲' },
  { country: 'Bahrain', code: '+973', flag: '🇧🇭' },
  { country: 'Sri Lanka', code: '+94', flag: '🇱🇰' },
  { country: 'Bangladesh', code: '+880', flag: '🇧🇩' },
];

export const Contact: React.FC = () => {
  const location = useLocation();
  const navState = location.state as {
    product?: StaticProduct;
    serviceTitle?: string;
  } | null;

  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const selectedCountry = COUNTRY_CODES.find(({ code }) => code === countryCode) ?? COUNTRY_CODES[0];
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(SERVICES[0].title);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; topic?: string }>({});
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    if (navState?.serviceTitle) {
      setTopic(navState.serviceTitle);
    } else if (navState?.product) {
      const p = navState.product;
      setTopic('Product Catalogue Enquiry');
      setNotes(`Product: ${p.brand_name} ${p.name} (${p.model_number})`);
    }
  }, [navState]);

  const validate = () => {
    const next: { name?: string; phone?: string; topic?: string } = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^\d{7,14}$/.test(phone)) {
      next.phone = 'Enter 7 to 14 digits for the local phone number.';
    }
    if (!topic.trim()) {
      next.topic = 'Please select a service topic.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    const destination = COMPANY_CONFIG.whatsappNumber.replace(/\D/g, '');
    const lines = [
      'NEW WEBSITE ENQUIRY — NOVA TECHNOLOGIES & TRADING',
      `Name: ${name.trim()}`,
      `Phone Number: ${countryCode} ${phone}`,
      `Topic: ${topic}`,
    ];
    if (notes.trim()) {
      lines.push(`Details: ${notes.trim()}`);
    }

    const encoded = encodeURIComponent(lines.join('\n'));
    const url = `https://wa.me/${destination}?text=${encoded}`;
    setWhatsappUrl(url);
    sessionStorage.setItem(WHATSAPP_RETURN_KEY, String(Date.now()));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white text-[#111111]">
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#111111] sm:text-5xl">
              Contact Us
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#667085] sm:text-base">
              We’re here to help. Share your requirements and our team will get back to you.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 lg:pb-20">
        <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-8 px-4 sm:px-6 md:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
          {/* Contact Information */}
          <aside className="space-y-7 py-2">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#111111] sm:text-4xl">Get in touch</h2>
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <div>
                  <div className="text-xs font-medium text-[#667085]">Email</div>
                  <a href={`mailto:${COMPANY_CONFIG.email}`} className="mt-1 inline-block font-medium text-[#111111] hover:text-[#0B1F3A]">{COMPANY_CONFIG.email}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div>
                  <div className="text-xs font-medium text-[#667085]">Phone</div>
                  <a href={`tel:${COMPANY_CONFIG.phone}`} className="mt-1 inline-block font-medium text-[#111111] hover:text-[#0B1F3A]">{COMPANY_CONFIG.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div>
                  <div className="text-xs font-medium text-[#667085]">Address</div>
                  <div className="mt-1 max-w-xs font-medium leading-relaxed text-[#111111]">{COMPANY_CONFIG.address}</div>
                </div>
              </div>
            </div>
          </aside>

          {/* Simple WhatsApp Redirect Form */}
          <div>
            <h2 className="sr-only">Send us a message</h2>

            {whatsappUrl && (
              <div className="mt-6 p-4 rounded-xl bg-[#0B1F3A]/10 border border-[#0B1F3A]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-sm text-[#111111]">
                  <CheckCircle2 className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5" />
                  <span>WhatsApp message prepared! If it did not open automatically, click the button.</span>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#081529] shrink-0"
                >
                  Open WhatsApp
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-[#111111] mb-1.5">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="Enter your full name"
                  className={`w-full rounded-full border bg-[#F3F4F4] px-5 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-[#E5E7EB] focus:border-[#0B1F3A] focus:ring-[#0B1F3A]/15'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-bold text-[#111111] mb-1.5">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <div className={`flex w-full items-center overflow-hidden rounded-full border bg-[#F3F4F4] transition focus-within:bg-white focus-within:ring-2 ${
                  errors.phone
                    ? 'border-red-500 focus-within:ring-red-200'
                    : 'border-[#E5E7EB] focus-within:border-[#0B1F3A] focus-within:ring-[#0B1F3A]/15'
                }`}>
                  <div className="relative flex h-11 shrink-0 items-center gap-1 pl-4 pr-3 text-base text-[#111111]">
                    <span aria-hidden="true">{selectedCountry.flag}</span>
                    <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 text-[#667085]" />
                    <select
                      id="country-code"
                      aria-label="Country calling code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    >
                      {COUNTRY_CODES.map(({ country, code, flag }) => (
                        <option key={`${country}-${code}`} value={code}>{`${flag} ${country} (${code})`}</option>
                      ))}
                    </select>
                  </div>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                    maxLength={14}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, '').slice(0, 14));
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="Local phone number"
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className="h-11 w-full min-w-0 border-0 bg-transparent px-1 pr-4 text-sm text-[#111111] outline-none placeholder:text-[#667085] focus:ring-0"
                  />
                </div>
                {errors.phone && (
                  <p id="phone-error" className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.phone}
                  </p>
                )}
              </div>
              </div>

              <div>
                <label htmlFor="topic" className="block text-xs font-bold text-[#111111] mb-1.5">
                  Topic (Select Service) <span className="text-red-600">*</span>
                </label>
                <select
                  id="topic"
                  required
                  value={topic}
                  onChange={(e) => {
                    setTopic(e.target.value);
                    if (errors.topic) setErrors({ ...errors, topic: undefined });
                  }}
                  className="w-full rounded-full border border-transparent bg-[#F3F4F4] px-5 py-3 text-sm focus:bg-white focus:border-[#0B1F3A] focus:outline-none"
                >
                  {TOPIC_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="notes" className="block text-xs font-bold text-[#111111] mb-1.5">
                  Message
                </label>
                <textarea
                  id="notes"
                  rows={5}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us a little about what you need..."
                  className="w-full rounded-2xl border border-transparent bg-[#F3F4F4] px-5 py-4 text-sm focus:bg-white focus:border-[#0B1F3A] focus:outline-none"
                />
              </div>

              <div className="pt-1">
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  <MessageCircle className="w-4 h-4" />
                  Send Message
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
