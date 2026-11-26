import React from 'react';
import { PortfolioConfig } from '../data/portfolio';

interface FooterProps {
  name: string;
  copyrightYear: string;
  contact: PortfolioConfig['contact'];
}

export const Footer: React.FC<FooterProps> = ({
  name,
  copyrightYear,
  contact,
}) => {
  return (
    <footer className="bg-[#191715] text-[#A8A095] border-t border-[#FAF8F4]/12">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-[13px]">
        <div className="flex items-center gap-3">
          <span className="font-serif text-sm text-[#FAF8F4]">{name}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">© {copyrightYear}</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#FAF8F4] transition-colors duration-150 whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="hover:text-[#FAF8F4] transition-colors duration-150 whitespace-nowrap"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};
