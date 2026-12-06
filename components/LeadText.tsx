import React from 'react';

const strong = 'font-semibold text-stone-900';

// Shows a lead phrase in bold: either "**Lead** rest" or "Lead: rest".
export const LeadText: React.FC<{ text: string }> = ({ text }) => {
  if (text.startsWith('**')) {
    const end = text.indexOf('**', 2);
    if (end > 2) {
      return (
        <>
          <strong className={strong}>{text.slice(2, end)}</strong>
          {text.slice(end + 2)}
        </>
      );
    }
  }
  const i = text.indexOf(': ');
  if (i > 0 && i < 40) {
    return (
      <>
        <strong className={strong}>{text.slice(0, i + 1)}</strong>
        {text.slice(i + 1)}
      </>
    );
  }
  return <>{text}</>;
};
