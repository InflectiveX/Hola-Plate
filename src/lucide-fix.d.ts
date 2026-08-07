
import type { LucideProps } from 'lucide-react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

export type LucideIcon = ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;

// Also make Icon type usable as JSX
declare module 'lucide-react' {
  export interface LucideProps {
    size?: number | string;
    strokeWidth?: number | string;
    className?: string;
  }
}
