import React from 'react';

interface NavbarProps {
  name: string;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ name }) => {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAF8F4]/92 backdrop-blur-sm border-b border-[#E5DFD5]">
      <div className="max-w-[1200px] mx-auto h-full px-6 sm:px-10 lg:px-12 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl font-normal tracking-[-0.015em] text-[#191715] hover:text-[#7A232E] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          {name}
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-6 sm:gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#4F4B45] hover:text-[#191715] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-[#7A232E] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
              />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
