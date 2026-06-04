import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'favorite';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

const variantClassNames: Record<ButtonVariant, string> = {
  primary: 'bg-blue-500 text-white hover:bg-blue-400',
  secondary: 'bg-violet-500 text-white hover:bg-violet-400',
  outline: 'border border-white/10 text-white hover:bg-white/10',
  favorite: 'bg-yellow-400 text-slate-950 hover:bg-yellow-300',
};

export function Button({
  children,
  variant = 'outline',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`h-12 rounded-xl px-6 font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${variantClassNames[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}