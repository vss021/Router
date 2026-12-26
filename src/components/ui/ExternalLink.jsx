export function ExternalLink({ children, className = '', ...props }) {
  return (
    <a target="_blank" rel="noreferrer" className={className} {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
