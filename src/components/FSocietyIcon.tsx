import React from 'react';

interface FSocietyIconProps {
  className?: string;
}

export const FSocietyIcon: React.FC<FSocietyIconProps> = ({ className = "w-6 h-6" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="FSociety Mask Logo"
    >
      {/* Top Hat Crown */}
      <path 
        d="M32 38V16C32 13 38 12 50 12C62 12 68 13 68 16V38" 
        stroke="currentColor" 
        strokeWidth="4" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hat Ribbon */}
      <path 
        d="M33 32H67" 
        stroke="currentColor" 
        strokeWidth="3.5" 
      />
      {/* Hat Brim */}
      <path 
        d="M18 38C26 38 37 39 50 39C63 39 74 38 82 38C85 38 86 41 83 43C78 46 68 46 64 46H36C32 46 22 46 17 43C14 41 15 38 18 38Z" 
        fill="currentColor"
      />
      {/* Face Contour */}
      <path 
        d="M26 44C26 64 36 84 50 90C64 84 74 64 74 44" 
        stroke="currentColor" 
        strokeWidth="4" 
        strokeLinecap="round"
      />
      {/* Cheeks Outline */}
      <path 
        d="M30 48C30 62 38 76 50 82C62 76 70 62 70 48" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* Eyebrows */}
      <path 
        d="M33 50C37 47 43 49 46 52" 
        stroke="currentColor" 
        strokeWidth="3.5" 
        strokeLinecap="round"
      />
      <path 
        d="M67 50C63 47 57 49 54 52" 
        stroke="currentColor" 
        strokeWidth="3.5" 
        strokeLinecap="round"
      />
      {/* Eye Slits */}
      <path 
        d="M34 55C38 53 43 55 44 57C40 58 36 57 34 55Z" 
        fill="currentColor"
      />
      <path 
        d="M66 55C62 53 57 55 56 57C60 58 64 57 66 55Z" 
        fill="currentColor"
      />
      {/* Nose */}
      <path 
        d="M50 54V62C47 62 46 65 47 66C49 67 51 67 53 66C54 65 53 62 50 62" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Iconic Handlebar Mustache */}
      <path 
        d="M30 65C36 63 43 66 50 69C57 66 64 63 70 65C73 66 71 72 65 71C59 70 54 73 50 74C46 73 41 70 35 71C29 72 27 66 30 65Z" 
        fill="currentColor"
      />
      {/* Goatee Beard */}
      <path 
        d="M47 77H53V84C53 86 50 87 50 87C50 87 47 86 47 84V77Z" 
        fill="currentColor"
      />
    </svg>
  );
};
