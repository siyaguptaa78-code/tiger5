'use client';

import { useState } from 'react';

interface SafeTigerImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeTigerImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: SafeTigerImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`tiger-fallback ${className}`}
        role="img"
        aria-label={alt}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #ff944d 0%, #ffb800 100%)',
          color: '#fff',
          fontWeight: 700,
          padding: '1.5rem',
          textAlign: 'center',
          minHeight: '220px',
        }}
      >
        <span style={{ fontSize: '2.5rem', marginBottom: '0.4rem' }}>🐯</span>
        <span style={{ fontSize: '0.88rem', opacity: 0.95 }}>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setFailed(true)}
    />
  );
}
