import type { ButtonHTMLAttributes, ReactNode } from 'react';

import './ButtonGhost.css';

interface ButtonGhostProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  children: ReactNode;
}

export const ButtonGhost: React.FC<ButtonGhostProps> = ({ icon, children, className = '', ...props }) => (
  <button type="button" className={`btn-ghost ${className}`} {...props}>
    {icon}
    <span>{children}</span>
  </button>
);
