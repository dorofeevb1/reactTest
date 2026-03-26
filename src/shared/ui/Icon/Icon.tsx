import type { ReactNode } from 'react';

interface IconProps {
  children: ReactNode;
  size?: number;
  className?: string;
  stroke?: string;
  fill?: string;
  onClick?: () => void;
}

export function Icon({
  children,
  size = 20,
  className,
  stroke = 'currentColor',
  fill = 'none',
  onClick,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      onClick={onClick}
    >
      {children}
    </svg>
  );
}
