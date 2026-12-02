const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap transition-all duration-200 select-none disabled:cursor-not-allowed disabled:opacity-60';

const variants = {
  primary:
    'bg-accent text-white shadow-glow hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0',
  secondary:
    'border border-border-strong bg-surface text-fg hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent-fg active:translate-y-0',
  ghost: 'text-muted hover:bg-surface-2 hover:text-fg',
};

const sizes = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[0.95rem]',
};

/**
 * Renders an <a> when `href` is passed, otherwise a <button>.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  className = '',
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon aria-hidden="true" className="size-4 shrink-0" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon aria-hidden="true" className="size-4 shrink-0" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
