import React from 'react';

interface BrandLogoProps {
  inverted?: boolean;
  compactMobile?: boolean;
}

export function BrandLogo({
  inverted = false,
  compactMobile = false,
}: BrandLogoProps) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 font-display text-[19px] font-extrabold tracking-tight sm:text-[21px]">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        fill="none"
        aria-hidden="true"
        className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
      >
        <circle
          cx="256"
          cy="256"
          r="240"
          fill={inverted ? '#3a3632' : '#282522'}
        />
        <path
          d="M210 156V138C210 107.072 230.595 82 256 82C281.405 82 302 107.072 302 138V156"
          stroke="#FFFFFF"
          strokeWidth="24"
          strokeLinecap="round"
        />
        <path
          d="M174 172H338C358 172 373 187 377 207L396 368C399 396 377 420 349 420H295C267 420 245 397 248 369C250 352 255 339 258 326C262 304 246 286 225 289C212 291 198 294 185 294C155 294 134 268 139 238L146 198C150 182 160 172 174 172Z"
          fill="#F68B1E"
        />
        <path
          d="M126 335L214 307C229 302 243 316 238 331L210 419C205 434 184 436 176 422L160 393C157 388 152 384 147 381L119 366C106 359 111 340 126 335Z"
          fill="#FFFFFF"
        />
      </svg>
      <span
        className={`${compactMobile ? 'hidden xs:inline sm:inline' : ''} ${
          inverted ? 'text-white' : 'text-[#313133]'
        }`}
      >
        Soko<span className="text-[#f68b1e]">Hub</span>
      </span>
    </span>
  );
}
