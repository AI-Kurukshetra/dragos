'use client';

import { useState } from 'react';

export function SearchInput({
  placeholder,
  onSearch
}: {
  placeholder: string;
  onSearch: (value: string) => void;
}) {
  const [value, setValue] = useState('');

  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-surfaceMuted px-4 py-2">
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            onSearch(value);
          }
        }}
        placeholder={placeholder}
        className="w-56 bg-transparent text-sm text-ink outline-none"
      />
      <button
        type="button"
        className="text-xs font-semibold uppercase tracking-wide text-accent"
        onClick={() => onSearch(value)}
      >
        Search
      </button>
    </div>
  );
}
