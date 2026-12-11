import { useState } from 'react';

interface AvatarImageProps {
  src?: string;
  name: string;
  sizeClass?: string;
}

export function AvatarImage({ src, name, sizeClass = 'w-10 h-10' }: AvatarImageProps) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .split(' ')
    .filter((part) => !part.startsWith('('))
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  if (!src || failed) {
    return (
      <div
        className={`${sizeClass} shrink-0 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-semibold text-slate-700 select-none`}
        aria-label={name}
      >
        {initials || 'SV'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} shrink-0 rounded-lg object-cover border border-slate-200 bg-slate-100`}
    />
  );
}
