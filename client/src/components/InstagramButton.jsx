import React from 'react';

const InstagramButton = () => {
  return (
    <a
      href="https://www.instagram.com/zapzen.x?utm_source=qr&igsh=MWllYzkzbGhtZWcwMw=="
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-0 top-1/2 -translate-y-1/2 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-3 rounded-l-xl shadow-lg hover:shadow-xl hover:-translate-x-2 transition-all duration-300 z-50 group flex items-center gap-2"
      aria-label="Follow ZAPZEN.X on Instagram"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-white h-6 w-6"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-xs group-hover:opacity-100 group-hover:ml-2 transition-all duration-500 text-white font-medium">
        Follow Us
      </span>
    </a>
  );
};

export default InstagramButton;
