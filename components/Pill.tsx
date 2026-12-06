import React from 'react';

interface PillProps {
  children: React.ReactNode;
}

export const Pill: React.FC<PillProps> = ({ children }) => (
  <span className="rounded-full border border-stone-200 bg-white px-3 py-1 text-sm text-stone-700 shadow-sm">
    {children}
  </span>
);
