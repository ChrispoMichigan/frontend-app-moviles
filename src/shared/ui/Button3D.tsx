import type { ButtonHTMLAttributes, ReactNode } from 'react';

import './Button3D.css';

interface Button3DProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  children: ReactNode;
}

export const Button3D: React.FC<Button3DProps> = ({ icon, children, className = '', ...props }) => (
  <button type="button" className={`btn-3d ${className}`} {...props}>
    {icon}
    <span>{children}</span>
  </button>
);
