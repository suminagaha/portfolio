import { useState } from 'react';
import { FiImage } from 'react-icons/fi';

/** Project screenshot with lazy loading and a graceful fallback. */
export default function ProjectImage({ project, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);

  if (failed || !project.image) {
    return (
      <div
        className={`grid place-items-center bg-surface-2 text-subtle ${className}`}
        role="img"
        aria-label={`${project.title} screenshot unavailable`}
      >
        <FiImage aria-hidden="true" className="size-8" />
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} — ${project.subtitle} preview`}
      width="1200"
      height="750"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
