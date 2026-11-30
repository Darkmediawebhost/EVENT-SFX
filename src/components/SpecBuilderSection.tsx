import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { EVENTFX_INFO } from '../data/eventFxData';

const EVENT_TYPES = [
  'Wedding / Varmala',
  'Concert & Festival',
  'Corporate & Launch Gala',
  'College Fest / Private Party',
];

interface SpecBuilderSectionProps {
  selectedFx?: string[];
  onToggleFx?: (label: string) => void;
}

export const SpecBuilderSection: React.FC<SpecBuilderSectionProps> = ({
  selectedFx = [],
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [cityDate, setCityDate] = useState('');
  const [message, setMessage] = useState('');

  const whatsappHref = useMemo(() => {
    const lines = [
      'Hi Event SFX (Sandesh SFX),',
      `Event Type: ${eventType}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      cityDate.trim() ? `City & Date: ${cityDate.trim()}` : null,
      selectedFx.length > 0 ? `Interested Effects: ${selectedFx.join(', ')}` : null,
      message.trim() ? `Details: ${message.trim()}` : null,
    ].filter(Boolean);

    return `${EVENTFX_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [name, phone, eventType, cityDate, message, selectedFx]);

  return (
    <section
      id="contact-us"
      className="w-full px-gutter lg:px-margin py-space-2xl bg-surface-container-lowest relative overflow-hidden scroll-mt-20"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute -right-40 -bottom-40 w-96 h-96 bg-primary-container/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-space-xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center flex flex-col gap-space-xs max-w-2xl mx-auto"
        >
          <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-primary">
            SIMPLE BOOKING • DIRECT WHATSAPP CONNECT
          </span>
          <h2 className="font-headline-lg text-headline-lg uppercase text-on-surface">
            MESSAGE US ON WHATSAPP
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Fill in your basic event details below and tap Send on WhatsApp to chat directly with
            our Padubidri crew.
          </p>
        </motion.div>

        {/* Direct Contact Channels Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-space-md"
        >
          <div className="flex items-center gap-space-md p-4 sm:p-space-md rounded-xl bg-surface-container-low border border-white/[0.07]">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-white shrink-0 shadow-[0_0_14px_rgba(229,9,20,0.4)]">
              <span className="material-symbols-outlined">call</span>
            </div>
            <div>
              <div className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                Call / WhatsApp
              </div>
              <a
                href="tel:+918792248494"
                className="block font-body-md text-body-md font-semibold text-on-surface hover:text-primary transition-colors tabular-nums"
              >
                {EVENTFX_INFO.phonePrimary}
              </a>
              <a
                href="tel:+917411333494"
                className="block font-body-sm text-xs text-primary hover:underline tabular-nums"
              >
                Alt: {EVENTFX_INFO.phoneSecondary}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-space-md p-4 sm:p-space-md rounded-xl bg-surface-container-low border border-white/[0.07]">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <div className="min-w-0">
              <div className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                Email &amp; Hours
              </div>
              <a
                href={`mailto:${EVENTFX_INFO.email}`}
                className="block font-body-sm text-body-sm font-semibold text-on-surface hover:text-primary transition-colors truncate"
              >
                {EVENTFX_INFO.email}
              </a>
              <div className="font-body-sm text-xs text-on-surface-variant">
                {EVENTFX_INFO.hours}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-space-md p-4 sm:p-space-md rounded-xl bg-surface-container-low border border-white/[0.07]">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined">location_on</span>
            </div>
            <div>
              <div className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                Padubidri HQ (NH 66)
              </div>
              <div className="font-body-sm text-body-sm font-medium text-on-surface">
                Anantha Towers, Padubidri
              </div>
              <a
                href={EVENTFX_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-body-sm text-xs text-primary hover:underline mt-0.5"
              >
                Instagram: {EVENTFX_INFO.instagram}
              </a>
            </div>
          </div>
        </motion.div>

        {/* Simple WhatsApp Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="bg-surface-container border border-white/[0.08] rounded-2xl p-5 sm:p-space-lg lg:p-space-xl shadow-2xl flex flex-col gap-space-md"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-space-md">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest border border-white/10 text-on-surface placeholder:text-on-surface-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-phone"
                className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant"
              >
                Phone / WhatsApp Number
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98XXX XXXXX"
                className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest border border-white/10 text-on-surface placeholder:text-on-surface-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-event-type"
                className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant"
              >
                Event Type
              </label>
              <select
                id="contact-event-type"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest border border-white/10 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              >
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-[#121317] text-white">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-city-date"
                className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant"
              >
                City &amp; Event Date
              </label>
              <input
                id="contact-city-date"
                type="text"
                value={cityDate}
                onChange={(e) => setCityDate(e.target.value)}
                placeholder="e.g. Mangalore, Dec 18"
                className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest border border-white/10 text-on-surface placeholder:text-on-surface-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-message"
              className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant"
            >
              Message (Optional)
            </label>
            <textarea
              id="contact-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your venue details, sparkular/smoke/laser requirements, or timing..."
              className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest border border-white/10 text-on-surface placeholder:text-on-surface-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#07190e] font-label-md text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-[0_10px_28px_rgba(37,211,102,0.3)] transition-all"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 shrink-0"
                aria-hidden="true"
              >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.56 20.15 9.11 19.75 7.84 19L7.54 18.82L4.42 19.64L5.25 16.6L5.05 16.29C4.22 14.97 3.79 13.45 3.79 11.91C3.79 7.37 7.49 3.67 12.04 3.67C14.24 3.67 16.31 4.53 17.87 6.09C19.42 7.64 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.05 20.15ZM16.56 13.99C16.31 13.87 15.1 13.27 14.87 13.19C14.65 13.1 14.48 13.06 14.32 13.31C14.15 13.56 13.68 14.12 13.53 14.28C13.39 14.45 13.24 14.47 13 14.35C12.75 14.22 11.95 13.96 11 13.11C10.26 12.45 9.76 11.63 9.62 11.39C9.47 11.14 9.6 11.01 9.73 10.89C9.84 10.78 9.98 10.6 10.1 10.45C10.22 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.48 9.78 8.27 9.57 7.77C9.37 7.29 9.17 7.36 9.02 7.35C8.88 7.34 8.71 7.34 8.55 7.34C8.39 7.34 8.12 7.4 7.89 7.65C7.67 7.9 7.03 8.5 7.03 9.71C7.03 10.92 7.91 12.09 8.03 12.25C8.16 12.42 9.76 14.9 12.23 15.96C12.82 16.21 13.28 16.36 13.63 16.48C14.22 16.66 14.76 16.64 15.18 16.58C15.65 16.51 16.64 15.98 16.84 15.4C17.05 14.82 17.05 14.33 16.99 14.22C16.92 14.12 16.8 14.06 16.56 13.99Z" />
              </svg>
              <span>Send on WhatsApp</span>
            </a>

            <a
              href="tel:+918792248494"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary-container hover:bg-secondary-container text-white font-label-md text-xs sm:text-sm font-bold uppercase tracking-wider transition-all"
            >
              <span className="material-symbols-outlined text-lg">call</span>
              <span className="tabular-nums">Call {EVENTFX_INFO.phonePrimary}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
