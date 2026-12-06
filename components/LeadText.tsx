import React from 'react';

// Shows a lead phrase like "Research first:" in bold.
export const LeadText: React.FC<{ text: string }> = ({ text }) => {
  const i = text.indexOf(': ');
  if (i > 0 && i < 40) {
    return (
      <>
        <strong className="font-semibold text-gray-900">{text.slice(0, i + 1)}</strong>
        {text.slice(i + 1)}
      </>
    );
  }
  return <>{text}</>;
};
