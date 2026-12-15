import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CTASectionProps {
  eyebrow?: string;
  headline: string;
  description?: string;
  buttonLabel: string;
  buttonTo?: string;
  image?: string;
  compactOnSmall?: boolean;
  inlineOnSmall?: boolean;
  hideDescriptionOnSmall?: boolean;
  hideEyebrowOnSmall?: boolean;
}

export const CTASection: React.FC<CTASectionProps> = ({
  eyebrow = 'Enquiries & Quotations',
  headline,
  description,
  buttonLabel,
  buttonTo = '/contact',
  image,
  compactOnSmall = false,
  inlineOnSmall = false,
  hideDescriptionOnSmall = false,
  hideEyebrowOnSmall = false,
}) => {
  const imageCardSize = compactOnSmall
    ? 'min-h-[190px] sm:min-h-[280px]'
    : 'min-h-[250px] sm:min-h-[280px]';
  const imageContentSize = compactOnSmall
    ? 'min-h-[190px] justify-center p-5 sm:min-h-[280px] sm:p-10'
    : 'min-h-[250px] justify-center p-7 sm:min-h-[280px] sm:p-10';

  return (
    <section className="bg-white border-t border-[#E5E7EB]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className={`relative isolate overflow-hidden rounded-2xl bg-[#081529] ${image ? imageCardSize : 'p-8 sm:p-12'}`}>
          {image && <img src={image} alt="Modern building with integrated security and technology systems" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />}
          {image && <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061326]/95 via-[#061326]/80 to-[#061326]/20" />}
          <div className={`cta-stack-at-320x568 flex h-full ${inlineOnSmall ? 'flex-row items-center justify-between' : 'flex-col'} ${compactOnSmall ? 'gap-3 sm:gap-5' : 'gap-8'} ${image ? `${imageContentSize} md:flex-row md:items-center md:justify-between` : 'md:flex-row md:items-center md:justify-between'}`}>
          <div className="min-w-0 max-w-2xl">
            {eyebrow && <div className={`mb-2.5 inline-flex items-center gap-2 ${hideEyebrowOnSmall ? 'hidden sm:inline-flex' : ''}`}>
              <span className="w-2 h-2 rounded-full bg-white" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                {eyebrow}
              </span>
            </div>}
            <h2 className={`${inlineOnSmall ? 'text-base sm:text-3xl' : 'text-2xl sm:text-3xl'} break-words font-extrabold leading-tight text-white`}>
              {headline}
            </h2>
            {description && (
              <p className={`mt-3 text-sm sm:text-base text-white/75 leading-relaxed ${hideDescriptionOnSmall ? 'hidden sm:block' : ''}`}>
                {description}
              </p>
            )}
          </div>
          <div className="cta-action-at-320x568 shrink-0">
            <Link
              to={buttonTo}
              className={`inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-white font-semibold text-[#0B1F3A] transition-colors hover:bg-[#E9EDF2] ${inlineOnSmall ? 'gap-1 px-3 py-2 text-[10px] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm' : 'gap-2.5 px-6 py-3 text-sm'}`}
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
