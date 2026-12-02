export default function TechTag({ children, muted = false }) {
  return (
    <li
      className={`rounded-md border px-2 py-1 font-mono text-[0.7rem] leading-none ${
        muted
          ? 'border-dashed border-border-strong text-subtle'
          : 'border-border bg-surface-2 text-muted'
      }`}
    >
      {children}
    </li>
  );
}
