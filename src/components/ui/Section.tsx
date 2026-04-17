import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  bgColor?: 'white' | 'gray' | 'black';
  padding?: 'sm' | 'md' | 'lg';
}

export default function Section({
  children,
  className = '',
  bgColor = 'white',
  padding = 'lg',
}: SectionProps) {
  const bgColors = {
    white: 'bg-white',
    gray: 'bg-[#fafafa]',
    black: 'bg-black',
  };

  const paddings = {
    sm: 'py-12',
    md: 'py-16',
    lg: 'py-24',
  };

  return (
    <section className={`${bgColors[bgColor]} ${paddings[padding]} ${className}`}>
      {children}
    </section>
  );
}

