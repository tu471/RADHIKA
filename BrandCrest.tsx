import React from 'react';

export function BrandCrest({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-full bg-[#FAF7F0] border border-white/90 ring-1 ring-[#EAB308]/55 shadow-sm shrink-0 ${className}`}
    >
      <img
        src="/assets/aistudio/image_17c4d74f.png"
        alt="Radhika Decorators and Caterers logo"
        className="w-full h-full object-cover scale-[1.42] mix-blend-multiply select-none"
      />
    </span>
  );
}

export function ClocheIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="7.5" r="1.8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5 22C5 15.9249 9.92487 11 16 11C22.0751 11 27 15.9249 27 22H5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M3 24.5H29" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
