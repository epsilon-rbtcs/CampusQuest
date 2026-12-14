import type { ComponentProps } from 'react';

type RetroButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'neutral';
};

export default function RetroButton({
  variant = 'primary',
  type = 'button',
  disabled,
  className = '',
  ...props
}: RetroButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={`nes-btn retro-button is-${variant} ${disabled ? 'is-disabled' : ''} ${className}`}
    />
  );
}
