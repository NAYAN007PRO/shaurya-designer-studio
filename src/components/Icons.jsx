import React from 'react';

export function DressLogoIcon({ className = 'w-9 h-9', color = '#5E1328' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Delicate outer mannequin hanger flourish */}
      <path
        d="M32 6C30.3 6 29 7.3 29 9C29 10.2 29.8 11.2 31 11.6L32 13L33 11.6C34.2 11.2 35 10.2 35 9C35 7.3 33.7 6 32 6Z"
        fill={color}
      />
      {/* Bodice */}
      <path
        d="M23 16L27 14L32 17.5L37 14L41 16L38.2 27.5H25.8L23 16Z"
        fill={color}
      />
      {/* Waist ribbon */}
      <path d="M25 27.5H39V30.5H25V27.5Z" fill="#C79A6B" />
      {/* Flowing flared lehenga/gown skirt */}
      <path
        d="M25.5 30.5H38.5L51 54.5C45.5 57.5 39 58.5 32 58.5C25 58.5 18.5 57.5 13 54.5L25.5 30.5Z"
        fill={color}
      />
      {/* Subtle pleat highlights */}
      <path
        d="M32 31.5V56.5M28 32L21 54.5M36 32L43 54.5"
        stroke="#FBF5EF"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.651 1.784 6.678L2.667 29.333l6.818-1.788a13.28 13.28 0 0 0 6.519 1.703h.005c7.362 0 13.333-5.973 13.333-13.335 0-3.562-1.387-6.912-3.905-9.43a13.25 13.25 0 0 0-9.433-3.816Zm0 24.337h-.004a11.04 11.04 0 0 1-5.63-1.542l-.404-.24-4.185 1.097 1.117-4.08-.263-.418a11.02 11.02 0 0 1-1.693-5.884c0-6.085 4.951-11.036 11.041-11.036 2.948 0 5.719 1.15 7.803 3.235a10.97 10.97 0 0 1 3.233 7.804c-.002 6.086-4.954 11.064-11.015 11.064Zm6.051-8.268c-.332-.166-1.964-.97-2.268-1.08-.305-.11-.526-.166-.748.166-.222.333-.859 1.08-1.053 1.302-.194.221-.388.249-.72.083-.332-.166-1.402-.517-2.671-1.648-.988-.881-1.655-1.969-1.849-2.301-.194-.333-.021-.513.146-.679.15-.149.332-.388.498-.582.166-.194.222-.333.332-.554.111-.222.055-.416-.028-.582-.083-.166-.748-1.801-1.025-2.467-.27-.649-.544-.561-.748-.571l-.637-.011c-.222 0-.582.083-.887.416-.305.333-1.164 1.138-1.164 2.774s1.192 3.217 1.358 3.439c.166.221 2.346 3.583 5.683 5.025.794.343 1.414.547 1.897.7.797.253 1.522.217 2.095.132.639-.096 1.964-.803 2.241-1.579.277-.776.277-1.441.194-1.579-.083-.138-.305-.222-.637-.388Z" />
    </svg>
  );
}

export function BlouseIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
      <path d="M8 7l4-2 4 4 4-4 4 2 3 7-4 2-1-4v14H10V12l-1 4-4-2 3-7z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 5.5c1.5 2 2.6 3.5 4 3.5s2.5-1.5 4-3.5" strokeLinecap="round" />
    </svg>
  );
}

export function DressIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
      <path d="M11 4l2 4h6l2-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 8l-2 6h10l-2-6" strokeLinejoin="round" />
      <path d="M11 14L6.5 27.5c3 .8 6 1.2 9.5 1.2s6.5-.4 9.5-1.2L21 14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ScissorsIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
      <circle cx="8.5" cy="9.5" r="3.5" />
      <circle cx="8.5" cy="22.5" r="3.5" />
      <path d="M11.5 11.5L26 22" strokeLinecap="round" />
      <path d="M11.5 20.5L26 10" strokeLinecap="round" />
    </svg>
  );
}

export function GownIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
      <path d="M12 4.5l4 3 4-3 2 5-3 3.5h-6L10 9.5l2-5z" strokeLinejoin="round" />
      <path d="M13 13L5.5 27c3.5 1.2 7 1.5 10.5 1.5s7-.3 10.5-1.5L19 13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 14v13" strokeLinecap="round" strokeOpacity="0.45" />
    </svg>
  );
}

export function BotanicalCorner({ className = '' }) {
  return (
    <svg viewBox="0 0 180 220" fill="none" className={className} aria-hidden="true">
      <path
        d="M15 210C40 160 65 110 115 55"
        stroke="#B38362"
        strokeWidth="1.4"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <path
        d="M42 156C18 142 14 118 35 112C50 108 55 135 42 156Z"
        fill="#C79A6B"
        fillOpacity="0.22"
        stroke="#B38362"
        strokeOpacity="0.45"
      />
      <path
        d="M66 118C44 102 42 74 65 70C80 68 82 98 66 118Z"
        fill="#C79A6B"
        fillOpacity="0.18"
        stroke="#B38362"
        strokeOpacity="0.45"
      />
      <path
        d="M90 84C116 88 134 66 122 48C110 34 92 58 90 84Z"
        fill="#C79A6B"
        fillOpacity="0.2"
        stroke="#B38362"
        strokeOpacity="0.45"
      />
      <path
        d="M60 144C90 146 114 128 102 108C92 92 70 118 60 144Z"
        fill="#5E1328"
        fillOpacity="0.08"
        stroke="#B38362"
        strokeOpacity="0.4"
      />
      <circle cx="122" cy="46" r="4.5" fill="#C79A6B" fillOpacity="0.45" />
      <circle cx="136" cy="34" r="3" fill="#C79A6B" fillOpacity="0.35" />
      <circle cx="96" cy="42" r="2.5" fill="#5E1328" fillOpacity="0.25" />
    </svg>
  );
}

export function GrayfranceLogoIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gfGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#374151" />
          <stop offset="100%" stopColor="#111827" />
        </linearGradient>
      </defs>
      <path
        d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
        fill="url(#gfGrad)"
        stroke="#9CA3AF"
        strokeWidth="1.2"
      />
      <path
        d="M21 11.5H13.5C11.8 11.5 10.5 12.8 10.5 14.5V17.5C10.5 19.2 11.8 20.5 13.5 20.5H19V16H15.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="16" r="1.4" fill="#C79A6B" />
    </svg>
  );
}
