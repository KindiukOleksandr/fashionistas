import React from 'react';

/**
 * Vector fashion illustration icon for boutique & wardrobe cards
 */
export default function ItemIcon({ item, size = 66 }) {
  if (!item) return null;
  const c = item.color;
  const a = item.accentColor || '#ffffff';

  return (
    <svg viewBox="0 0 80 80" width={size} height={size} style={{ filter: 'drop-shadow(0 4px 8px rgba(90,15,50,0.16))' }}>
      <circle cx="40" cy="40" r="36" fill="rgba(255, 92, 168, 0.08)" />
      {item.category === 'dress' && (
        <g>
          <path
            d={
              item.variant === 'gown'
                ? 'M29 14 Q40 22 51 14 L53 34 L65 70 Q40 75 15 70 L27 34 Z'
                : 'M29 16 Q40 24 51 16 L54 36 L62 62 Q40 67 18 62 L26 36 Z'
            }
            fill={c}
            stroke="rgba(0,0,0,0.12)"
            strokeWidth="1.4"
          />
          <rect x="27" y="33" width="26" height="4.5" rx="2" fill={a} />
        </g>
      )}
      {item.category === 'top' && (
        <g>
          <path
            d="M22 20 L31 16 Q40 24 49 16 L58 20 L65 36 L55 40 L52 30 L52 62 L28 62 L28 30 L25 40 L15 36 Z"
            fill={c}
            stroke={a}
            strokeWidth="1.5"
          />
        </g>
      )}
      {item.category === 'bottom' && (
        <g>
          {item.variant === 'skirt' ? (
            <path d="M25 22 L55 22 L64 62 Q40 68 16 62 Z" fill={c} stroke={a} strokeWidth="1.5" />
          ) : item.variant === 'shorts' ? (
            <path d="M22 24 L58 24 L62 52 L44 52 L40 41 L36 52 L18 52 Z" fill={c} stroke={a} strokeWidth="1.5" />
          ) : (
            <path d="M25 16 L55 16 L58 66 L44 66 L40 36 L36 66 L22 66 Z" fill={c} stroke={a} strokeWidth="1.5" />
          )}
        </g>
      )}
      {item.category === 'shoes' && (
        <g>
          <path
            d="M18 54 C24 54, 30 34, 34 26 L42 28 C41 42, 52 50, 64 52 L64 58 L38 58 L35 44 L29 58 L18 58 Z"
            fill={c}
            stroke={a}
            strokeWidth="1.6"
          />
        </g>
      )}
      {item.category === 'bag' && (
        <g>
          <path d="M28 28 C28 14, 52 14, 52 28" fill="none" stroke={a} strokeWidth="3.2" />
          <rect x="18" y="28" width="44" height="34" rx="6" fill={c} stroke={a} strokeWidth="1.8" />
          <circle cx="40" cy="42" r="4" fill={a} />
        </g>
      )}
      {item.category === 'accessory' && (
        <g>
          {item.variant === 'tiara' ? (
            <path d="M16 54 L24 30 L34 44 L40 20 L46 44 L56 30 L64 54 Z" fill={c} stroke={a} strokeWidth="1.8" />
          ) : item.variant === 'sunglasses' ? (
            <g>
              <rect x="14" y="31" width="22" height="16" rx="5" fill={c} stroke={a} strokeWidth="2" />
              <rect x="44" y="31" width="22" height="16" rx="5" fill={c} stroke={a} strokeWidth="2" />
              <line x1="36" y1="36" x2="44" y2="36" stroke={a} strokeWidth="2.5" />
            </g>
          ) : (
            <g>
              <path d="M20 28 Q40 58 60 28" fill="none" stroke={c} strokeWidth="5" strokeDasharray="5 3" />
              <circle cx="40" cy="48" r="6" fill={a} />
            </g>
          )}
        </g>
      )}
    </svg>
  );
}
