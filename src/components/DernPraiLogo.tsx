import React from 'react';

interface DernPraiLogoProps {
  className?: string;
  size?: number;
}

/**
 * Minimal linework brand mark combining:
 * 1) Mountain peak / trail path
 * 2) Herbal leaf / sprout
 * 3) GPS coordinate pin
 */
export const DernPraiLogo: React.FC<DernPraiLogoProps> = ({ className = '', size = 32 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer GPS pin silhouette */}
      <path
        d="M18 3C11.3726 3 6 8.37258 6 15C6 22.8 15.6 31.2 17.36 32.68C17.73 32.99 18.27 32.99 18.64 32.68C20.4 31.2 30 22.8 30 15C30 8.37258 24.6274 3 18 3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Mountain ridge & winding trail */}
      <path
        d="M9.5 21L14.5 14.5L18.5 18.5L22 14L26.5 21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Herbal sprout / leaf at the crest */}
      <path
        d="M18 14.5V9.5M18 11.5C18 9.2 20.2 7.8 22.5 8.2C22.2 10.6 20.4 11.8 18 11.5ZM18 12.8C18 10.7 15.8 9.5 13.7 9.9C14 12.1 15.8 13.1 18 12.8Z"
        stroke="#D9822B"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
