import React from 'react';

// Small uppercase label above a heading, in the accent colour.
// Use as="h2" when the section has no other h2.
export const Eyebrow: React.FC<{ children: React.ReactNode; as?: 'p' | 'h2' }> = ({ children, as = 'p' }) => {
  const Tag = as;
  return <Tag className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-700">{children}</Tag>;
};
