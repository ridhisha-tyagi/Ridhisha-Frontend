import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, X } from 'lucide-react';
import { PortfolioConfig } from '../data/portfolio';

interface ContactProps {
  contact: PortfolioConfig['contact'];
}

export const Contact: React.FC<ContactProps> = ({ contact }) => {
  const [copied, setCopied] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [subject, setSubject] = useState('Project inquiry');
  const [message, setMessage] = useState(
    'Hi Ridhisha,\n\nI came across your portfolio and would like to connect regarding ',
  );

  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(message);

  const mailtoDraftHref = `mailto:${contact.email}?subject=${encodedSubject}&body=${encodedBody}`;
  const gmailDraftHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contact.email,
  )}&su=${encodedSubject}&body=${encodedBody}`;
  const outlookDraftHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    contact.email,
  )}&subject=${encodedSubject}&body=${encodedBody}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#191715] text-[#FAF8F4] py-16 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left invitation */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#D9828D] mb-4">
              <span aria-hidden="true" className="w-6 h-px bg-[#D9828D]" />
              <span>Contact</span>
            </p>
            <h2
              id="contact-heading"
              className="font-serif font-normal text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.1] text-[#FAF8F4] text-balance"
            >
              {contact.heading}
            </h2>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.7] text-[#CBC4B8] max-w-[46ch]">
              {contact.supportingText}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                aria-expanded={composerOpen}
                onClick={() => setComposerOpen((prev) => !prev)}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#7A232E] hover:bg-[#8E2A37] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send an email</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 border border-[#FAF8F4]/25 hover:border-[#FAF8F4]/55 text-[#EAE4D9] text-sm font-medium rounded-[2px] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#D9828D]" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#CBC4B8]" aria-hidden="true" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>

            {/* Draft & Mail App Chooser */}
            {composerOpen && (
              <div className="mt-6 border border-[#FAF8F4]/18 bg-[#FAF8F4]/[0.035] p-5 sm:p-6 rounded-[2px] max-w-[540px]">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#FAF8F4]/12">
                  <p className="text-xs font-medium tracking-[0.03em] text-[#D9828D]">
                    Compose draft to {contact.email}
                  </p>
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    aria-label="Close email draft composer"
                    className="p-1 text-[#A8A095] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4 space-y-3.5">
                  <div>
                    <label
                      htmlFor="contact-draft-subject"
                      className="block text-xs text-[#A8A095] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-draft-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3 py-2 bg-[#191715] border border-[#FAF8F4]/20 focus:border-[#D9828D] text-sm text-[#FAF8F4] rounded-[2px] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-draft-body"
                      className="block text-xs text-[#A8A095] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-draft-body"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3 py-2 bg-[#191715] border border-[#FAF8F4]/20 focus:border-[#D9828D] text-sm text-[#FAF8F4] rounded-[2px] focus:outline-none resize-y"
                    />
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#FAF8F4]/12 flex flex-wrap items-center gap-3">
                  <a
                    href={gmailDraftHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7A232E] hover:bg-[#8E2A37] text-[#FAF8F4] text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap"
                  >
                    <span>Open in Gmail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={outlookDraftHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#FAF8F4]/25 hover:border-[#FAF8F4]/55 text-[#FAF8F4] text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap"
                  >
                    <span>Open in Outlook</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={mailtoDraftHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#FAF8F4]/25 hover:border-[#FAF8F4]/55 text-[#EAE4D9] text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap"
                  >
                    <span>Default mail app</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right direct channels */}
          <div className="lg:col-span-5 lg:pt-2">
            <div className="border border-[#FAF8F4]/14 bg-[#FAF8F4]/[0.025] p-6 sm:p-7 rounded-[2px] divide-y divide-[#FAF8F4]/14">
              <div className="pb-4 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium tracking-[0.03em] text-[#A8A095]">
                  Email
                </span>
                <button
                  type="button"
                  onClick={() => setComposerOpen(true)}
                  className="text-sm sm:text-[15px] text-[#FAF8F4] hover:text-[#D9828D] transition-colors duration-150 truncate cursor-pointer text-right"
                >
                  {contact.email}
                </button>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium tracking-[0.03em] text-[#A8A095]">
                  GitHub
                </span>
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm sm:text-[15px] text-[#FAF8F4] hover:text-[#D9828D] transition-colors duration-150 truncate"
                >
                  <span className="truncate">{contact.githubHandle}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="pt-4 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium tracking-[0.03em] text-[#A8A095]">
                  LinkedIn
                </span>
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm sm:text-[15px] text-[#FAF8F4] hover:text-[#D9828D] transition-colors duration-150 truncate"
                >
                  <span className="truncate">{contact.linkedinHandle}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
