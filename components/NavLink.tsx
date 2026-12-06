import React from 'react';

interface NavLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
}

export const NavLink: React.FC<NavLinkProps> = ({ href, label, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="text-sm font-medium text-stone-700 hover:text-stone-900"
  >
    {label}
  </a>
);
