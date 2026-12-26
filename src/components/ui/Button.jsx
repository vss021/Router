import { Link } from 'react-router';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60';
const variants = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'border border-control text-foreground hover:bg-surface',
};

const classes = (variant, className) => `${base} ${variants[variant]} ${className}`;

export function Button({ variant = 'primary', className = '', type = 'button', ...props }) {
  return <button type={type} className={classes(variant, className)} {...props} />;
}

export function ButtonLink({ variant = 'primary', className = '', ...props }) {
  return <Link className={classes(variant, className)} {...props} />;
}
