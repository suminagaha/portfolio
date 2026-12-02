import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { isLink, socials } from '../../data/site';

const items = [
  { key: 'github', label: 'GitHub', icon: FaGithub },
  { key: 'linkedin', label: 'LinkedIn', icon: FaLinkedinIn },
];

/** GitHub + LinkedIn icon buttons. Unset links render as disabled. */
export default function SocialLinks({ className = '', size = 'md' }) {
  const box = size === 'sm' ? 'size-9' : 'size-11';

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {items.map(({ key, label, icon: Icon }) => {
        const url = socials[key];
        const classes = `grid ${box} place-items-center rounded-xl border border-border bg-surface text-muted transition-all duration-200`;

        return (
          <li key={key}>
            {isLink(url) ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} profile (opens in a new tab)`}
                className={`${classes} hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent-fg`}
              >
                <Icon aria-hidden="true" className="size-[1.1rem]" />
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${label} profile link coming soon`}
                title={`${label} link coming soon`}
                className={`${classes} cursor-not-allowed opacity-50`}
              >
                <Icon aria-hidden="true" className="size-[1.1rem]" />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
