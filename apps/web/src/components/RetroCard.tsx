import type { ComponentProps } from 'react';

type RetroCardProps = ComponentProps<'article'> & {
  variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'error';
};

export default function RetroCard({
  variant = 'neutral',
  className = '',
  ...props
}: RetroCardProps) {
  return <article {...props} className={`nes-container retro-card is-${variant} ${className}`} />;
}
