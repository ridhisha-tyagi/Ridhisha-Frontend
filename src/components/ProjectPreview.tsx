import React, { useState } from 'react';
import { PreviewVariant } from '../data/portfolio';

interface ProjectPreviewProps {
  variant: PreviewVariant;
  name: string;
  imageSrc?: string;
  imageAlt?: string;
}

const ConceptualComposition: React.FC<{ variant: PreviewVariant }> = ({ variant }) => {
  switch (variant) {
    case 'prepstack':
      // Architectural flow composition: raw streams -> structured schema -> behavioral insight
      return (
        <div className="relative w-full h-full bg-[#F2EDE3] p-6 sm:p-8 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between text-[11px] tracking-[0.04em] text-[#6A6359]">
            <span>Concept Study — Data Taxonomy</span>
            <span className="tabular-nums">01</span>
          </div>

          <div className="my-auto py-4 grid grid-cols-12 gap-3 items-center">
            {/* Left column: unstructured event lines */}
            <div className="col-span-4 space-y-2">
              <div className="h-2 w-10/12 bg-[#D9D1C3]" />
              <div className="h-2 w-7/12 bg-[#D9D1C3]" />
              <div className="h-2 w-11/12 bg-[#D9D1C3]" />
              <div className="h-2 w-8/12 bg-[#7A232E]/45" />
              <div className="h-2 w-9/12 bg-[#D9D1C3]" />
            </div>

            {/* Center: transformation spine */}
            <div className="col-span-3 flex flex-col items-center justify-center gap-2">
              <div className="w-full h-px bg-[#BDB4A4]" />
              <div className="w-8 h-8 border border-[#191715]/40 bg-[#FAF8F4] flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-[#7A232E]" />
              </div>
              <div className="w-full h-px bg-[#BDB4A4]" />
            </div>

            {/* Right: structured behavioral layers */}
            <div className="col-span-5 space-y-2.5">
              <div className="border border-[#CFC7B8] bg-[#FAF8F4] px-3 py-2 flex items-center justify-between">
                <span className="h-1.5 w-14 bg-[#191715]/70" />
                <span className="h-1.5 w-5 bg-[#7A232E]" />
              </div>
              <div className="border border-[#CFC7B8] bg-[#FAF8F4] px-3 py-2 flex items-center justify-between">
                <span className="h-1.5 w-16 bg-[#191715]/45" />
                <span className="h-1.5 w-7 bg-[#191715]/25" />
              </div>
              <div className="border border-[#CFC7B8] bg-[#FAF8F4] px-3 py-2 flex items-center justify-between">
                <span className="h-1.5 w-12 bg-[#191715]/45" />
                <span className="h-1.5 w-4 bg-[#191715]/25" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#DED7C9] pt-3 text-[11px] text-[#6A6359]">
            <span>Placeholder Preview Composition</span>
            <span>Events → Insights</span>
          </div>
        </div>
      );

    case 'mylog':
      // Ruled builder journal & cadence composition
      return (
        <div className="relative w-full h-full bg-[#EFEAE0] p-6 sm:p-8 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between text-[11px] tracking-[0.04em] text-[#6A6359]">
            <span>Concept Study — Builder Cadence</span>
            <span className="tabular-nums">02</span>
          </div>

          <div className="my-auto py-3 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-7 border border-[#D4CCB9] bg-[#FAF8F4] p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between border-b border-[#E8E2D6] pb-2">
                <div className="h-2 w-16 bg-[#191715]/75" />
                <div className="h-1.5 w-6 bg-[#7A232E]" />
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-[#7A232E] shrink-0" />
                  <div className="h-1.5 w-full bg-[#D9D1C3]" />
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 border border-[#7A232E] shrink-0" />
                  <div className="h-1.5 w-4/5 bg-[#D9D1C3]" />
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 border border-[#191715]/30 shrink-0" />
                  <div className="h-1.5 w-3/5 bg-[#E4DDD0]" />
                </div>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between gap-2.5">
              <div className="flex-1 border border-[#D4CCB9] bg-[#F7F3EB] p-3 flex flex-col justify-between">
                <div className="h-1.5 w-10 bg-[#7A232E]/70" />
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full bg-[#D7CFC0]" />
                  <div className="h-1.5 w-2/3 bg-[#D7CFC0]" />
                </div>
              </div>
              <div className="flex-1 border border-[#D4CCB9] bg-[#191715] p-3 flex flex-col justify-between">
                <div className="h-1.5 w-8 bg-[#FAF8F4]/70" />
                <div className="h-1.5 w-4/5 bg-[#FAF8F4]/30" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#DAD3C4] pt-3 text-[11px] text-[#6A6359]">
            <span>Placeholder Preview Composition</span>
            <span>Log · Decide · Ship</span>
          </div>
        </div>
      );

    case 'slm-assistant':
      // Calm dialogue geometry & focused prompt rhythm study
      return (
        <div className="relative w-full h-full bg-[#1C1A18] text-[#FAF8F4] p-6 sm:p-8 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between text-[11px] tracking-[0.04em] text-[#B8B0A4]">
            <span>Concept Study — Focused Dialogue</span>
            <span className="tabular-nums">03</span>
          </div>

          <div className="my-auto py-4 max-w-[88%] mx-auto w-full space-y-4">
            <div className="flex items-start gap-3">
              <span className="mt-1 w-2 h-2 border border-[#B8B0A4]/60 shrink-0" />
              <div className="space-y-1.5 flex-1">
                <div className="h-2 w-2/3 bg-[#FAF8F4]/25" />
                <div className="h-2 w-1/2 bg-[#FAF8F4]/15" />
              </div>
            </div>

            <div className="h-px w-full bg-[#FAF8F4]/12" />

            <div className="flex items-start gap-3">
              <span className="mt-1 w-2 h-2 bg-[#B64855] shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-2 w-full bg-[#FAF8F4]/75" />
                <div className="h-2 w-11/12 bg-[#FAF8F4]/55" />
                <div className="h-2 w-4/6 bg-[#FAF8F4]/40" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#FAF8F4]/12 pt-3 text-[11px] text-[#B8B0A4]">
            <span>Placeholder Preview Composition</span>
            <span>Small Model · High Clarity</span>
          </div>
        </div>
      );

    case 'crochet-site':
      // Tactile woven lookbook grid & warm studio framing
      return (
        <div className="relative w-full h-full bg-[#F4EFE5] p-6 sm:p-8 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between text-[11px] tracking-[0.04em] text-[#6A6359]">
            <span>Concept Study — Craft Lookbook</span>
            <span className="tabular-nums">04</span>
          </div>

          <div className="my-auto py-3 grid grid-cols-12 gap-3.5 items-stretch">
            <div className="col-span-6 border border-[#D8D0C1] bg-[#EAE2D3] p-4 flex flex-col justify-between">
              <div className="space-y-1.5">
                {[0, 1, 2, 3].map((row) => (
                  <div key={row} className="flex gap-1.5">
                    <span className="h-2 flex-1 border border-[#9E9484]/45 rounded-[1px]" />
                    <span className="h-2 flex-1 border border-[#9E9484]/45 rounded-[1px]" />
                    <span className="h-2 flex-1 border border-[#9E9484]/45 rounded-[1px]" />
                  </div>
                ))}
              </div>
              <div className="pt-4 flex items-center justify-between">
                <span className="font-serif italic text-sm text-[#191715]">Handmade Goods</span>
                <span className="w-3 h-px bg-[#7A232E]" />
              </div>
            </div>

            <div className="col-span-6 flex flex-col justify-between gap-3">
              <div className="border border-[#D8D0C1] bg-[#FAF8F4] p-3.5 flex-1 flex flex-col justify-between">
                <span className="text-[10px] tracking-[0.04em] text-[#7A232E]">Edition 01</span>
                <div className="space-y-1.5">
                  <div className="h-2 w-4/5 bg-[#191715]/75" />
                  <div className="h-1.5 w-3/5 bg-[#CFC7B8]" />
                </div>
              </div>
              <div className="border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 py-2.5 flex items-center justify-between">
                <div className="h-1.5 w-16 bg-[#191715]/60" />
                <div className="h-4 w-10 border border-[#7A232E]/60" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#DED7C9] pt-3 text-[11px] text-[#6A6359]">
            <span>Placeholder Preview Composition</span>
            <span>Textile · Storefront</span>
          </div>
        </div>
      );

    case 'wordway':
      // Conceptual quest-map & vocabulary stage progression composition (replace with actual screenshot via imageSrc)
      return (
        <div className="relative w-full h-full bg-[#EFEAE0] p-6 sm:p-8 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between text-[11px] tracking-[0.04em] text-[#6A6359]">
            <span>Concept Study — Quest Progression &amp; Realms</span>
            <span className="tabular-nums">05</span>
          </div>

          <div className="my-auto py-4 grid grid-cols-12 gap-4 items-center">
            {/* Quest Map path nodes */}
            <div className="col-span-7 border border-[#D4CCB9] bg-[#FAF8F4] p-4 space-y-3.5">
              <div className="flex items-center justify-between text-[10px] tracking-[0.04em] text-[#6A6359]">
                <span>8 Realms · 128 Stages</span>
                <span className="text-[#7A232E] font-medium">Offline Ready</span>
              </div>

              <div className="flex items-center justify-between gap-2 py-2">
                <span className="w-6 h-6 border border-[#191715]/40 bg-[#191715] text-[#FAF8F4] text-[10px] flex items-center justify-center tabular-nums">
                  01
                </span>
                <span className="flex-1 h-px bg-[#7A232E]" />
                <span className="w-6 h-6 border border-[#7A232E] bg-[#7A232E] text-[#FAF8F4] text-[10px] flex items-center justify-center tabular-nums">
                  02
                </span>
                <span className="flex-1 h-px bg-[#C7BFB0]" />
                <span className="w-6 h-6 border border-[#BDB4A4] bg-[#F5F1E9] text-[#4F4B45] text-[10px] flex items-center justify-center tabular-nums">
                  03
                </span>
                <span className="flex-1 h-px bg-[#C7BFB0]" />
                <span className="w-6 h-6 border border-[#BDB4A4] bg-[#F5F1E9] text-[#6E685F] text-[10px] flex items-center justify-center tabular-nums">
                  04
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="border border-[#E3DDD2] bg-[#F6F2EA] px-2.5 py-2">
                  <div className="h-1.5 w-10 bg-[#191715]/65 mb-1.5" />
                  <div className="h-1 w-6 bg-[#7A232E]/70" />
                </div>
                <div className="border border-[#E3DDD2] bg-[#F6F2EA] px-2.5 py-2">
                  <div className="h-1.5 w-11 bg-[#191715]/55 mb-1.5" />
                  <div className="h-1 w-7 bg-[#BDB4A4]" />
                </div>
                <div className="border border-[#E3DDD2] bg-[#F6F2EA] px-2.5 py-2">
                  <div className="h-1.5 w-9 bg-[#191715]/55 mb-1.5" />
                  <div className="h-1 w-5 bg-[#BDB4A4]" />
                </div>
              </div>
            </div>

            {/* Cloud sync & leaderboard column */}
            <div className="col-span-5 flex flex-col gap-2.5">
              <div className="border border-[#D4CCB9] bg-[#FAF8F4] p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#7A232E] font-medium">Leaderboard</span>
                  <span className="h-1.5 w-6 bg-[#191715]/25" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full bg-[#191715]/60" />
                  <div className="h-1.5 w-4/5 bg-[#CFC7B8]" />
                  <div className="h-1.5 w-3/5 bg-[#CFC7B8]" />
                </div>
              </div>
              <div className="border border-[#191715] bg-[#191715] text-[#FAF8F4] px-3.5 py-2.5 flex items-center justify-between text-[10px]">
                <span>Cloud Sync</span>
                <span className="text-[#D9828D]">PWA</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#DAD3C4] pt-3 text-[11px] text-[#6A6359]">
            <span>Placeholder Preview — Add WordWay Screenshot</span>
            <span>Interactive Game · PWA</span>
          </div>
        </div>
      );
  }
};

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  variant,
  name,
  imageSrc,
  imageAlt,
}) => {
  const [imgError, setImgError] = useState(false);

  if (imageSrc && !imgError) {
    return (
      <img
        src={imageSrc}
        alt={imageAlt || `${name} preview`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
    );
  }

  return (
    <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.015]">
      <ConceptualComposition variant={variant} />
    </div>
  );
};
