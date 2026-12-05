import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PortfolioConfig } from '../data/portfolio';

interface ContactProps {
  contact: PortfolioConfig['contact'];
  preselectedService?: string;
}

export const Contact: React.FC<ContactProps> = ({ contact, preselectedService }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || 'Frontend Development');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !description.trim()) {
      setError('Please fill in all required fields (Name, Email, and Project Description).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(`Project Inquiry: ${service} (${name})`);
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${service}\nBudget: ${budget || 'Not specified'}\n\nProject Description:\n${description}`
  );
  const mailtoHref = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#191715] text-[#FAF8F4] py-16 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Contact Info & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#D9828D] mb-4">
                <span aria-hidden="true" className="w-6 h-px bg-[#D9828D]" />
                <span>Contact</span>
              </p>
              <h2
                id="contact-heading"
                className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.15] text-[#FAF8F4]"
              >
                {contact.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#CBC4B8]">
                {contact.supportingText}
              </p>
            </div>

            <div className="border border-[#FAF8F4]/14 bg-[#FAF8F4]/[0.025] p-6 rounded-[2px] divide-y divide-[#FAF8F4]/14">
              <div className="pb-4 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium tracking-[0.03em] text-[#A8A095]">
                  Email
                </span>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm sm:text-[15px] text-[#FAF8F4] hover:text-[#D9828D] transition-colors truncate"
                >
                  {contact.email}
                </a>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium tracking-[0.03em] text-[#A8A095]">
                  GitHub
                </span>
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm sm:text-[15px] text-[#FAF8F4] hover:text-[#D9828D] transition-colors truncate"
                >
                  <span className="truncate">{contact.githubHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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
                  className="group inline-flex items-center gap-1.5 text-sm sm:text-[15px] text-[#FAF8F4] hover:text-[#D9828D] transition-colors truncate"
                >
                  <span className="truncate">{contact.linkedinHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#FAF8F4]/25 hover:border-[#FAF8F4]/55 text-[#EAE4D9] text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#D9828D]" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#CBC4B8]" aria-hidden="true" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#FAF8F4]/18 bg-[#FAF8F4]/[0.035] p-6 sm:p-9 rounded-[2px]">
              <h3 className="font-serif text-2xl font-normal text-[#FAF8F4] mb-2">
                Project Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-[#A8A095] mb-6">
                Fill out the form below or dispatch your inquiry directly.
              </p>

              {submitted ? (
                <div className="border border-[#D9828D]/40 bg-[#D9828D]/10 p-6 rounded-[2px] text-center space-y-4">
                  <div className="w-10 h-10 mx-auto bg-[#7A232E] text-[#FAF8F4] rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h4 className="font-serif text-xl text-[#FAF8F4]">
                    Inquiry prepared successfully
                  </h4>
                  <p className="text-sm text-[#CBC4B8] max-w-[42ch] mx-auto">
                    Thank you, {name}. Click below to dispatch your message via your email client or send it directly to {contact.email}.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7A232E] hover:bg-[#8E2A37] text-[#FAF8F4] text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 border border-[#FAF8F4]/25 hover:border-[#FAF8F4]/55 text-[#FAF8F4] text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="space-y-4">
                  {error && (
                    <div className="p-3 border border-red-500/40 bg-red-500/10 text-red-200 text-xs rounded-[2px]">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs text-[#A8A095] mb-1.5"
                      >
                        Name <span className="text-[#D9828D]">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 bg-[#191715] border border-[#FAF8F4]/20 focus:border-[#D9828D] text-sm text-[#FAF8F4] rounded-[2px] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs text-[#A8A095] mb-1.5"
                      >
                        Email <span className="text-[#D9828D]">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full px-3.5 py-2.5 bg-[#191715] border border-[#FAF8F4]/20 focus:border-[#D9828D] text-sm text-[#FAF8F4] rounded-[2px] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-xs text-[#A8A095] mb-1.5"
                      >
                        Service required
                      </label>
                      <select
                        id="inquiry-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#191715] border border-[#FAF8F4]/20 focus:border-[#D9828D] text-sm text-[#FAF8F4] rounded-[2px] focus:outline-none cursor-pointer"
                      >
                        <option value="Frontend Development">Frontend Development</option>
                        <option value="MVP & Rapid Prototyping">MVP & Rapid Prototyping</option>
                        <option value="Product Workflow Development">Product Workflow Development</option>
                        <option value="AI Product Interfaces">AI Product Interfaces</option>
                        <option value="General Inquiry / Other">General Inquiry / Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-budget"
                        className="block text-xs text-[#A8A095] mb-1.5"
                      >
                        Estimated budget <span className="text-[#A8A095]/65">(optional)</span>
                      </label>
                      <input
                        id="inquiry-budget"
                        type="text"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="e.g. $2k - $5k / TBD"
                        className="w-full px-3.5 py-2.5 bg-[#191715] border border-[#FAF8F4]/20 focus:border-[#D9828D] text-sm text-[#FAF8F4] rounded-[2px] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-description"
                      className="block text-xs text-[#A8A095] mb-1.5"
                    >
                      Project description <span className="text-[#D9828D]">*</span>
                    </label>
                    <textarea
                      id="inquiry-description"
                      rows={4}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Tell me about your product, goals, timeline and technical scope..."
                      className="w-full px-3.5 py-2.5 bg-[#191715] border border-[#FAF8F4]/20 focus:border-[#D9828D] text-sm text-[#FAF8F4] rounded-[2px] focus:outline-none resize-y"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#7A232E] hover:bg-[#8E2A37] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
