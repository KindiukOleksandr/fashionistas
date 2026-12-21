import React from 'react';
import { ITEMS, SALON_OPTIONS } from '../data/gameData';

/**
 * Layered Vector Paper-Doll for "Модниці: Новий сезон"
 * Dynamically renders skin tone, makeup, hairstyle, top/bottom or dress, shoes, bag, and accessories.
 */
export default function FashionistaDoll({
  appearance,
  equipped,
  previewItem = null,
  height = 350,
}) {
  const skin = SALON_OPTIONS.skinTones.find((s) => s.id === appearance.skinTone) || SALON_OPTIONS.skinTones[1];
  const hairCol = SALON_OPTIONS.hairColors.find((h) => h.id === appearance.hairColor) || SALON_OPTIONS.hairColors[0];
  const eyeCol = SALON_OPTIONS.eyeColors.find((e) => e.id === appearance.eyeColor) || SALON_OPTIONS.eyeColors[0];
  const lipCol = SALON_OPTIONS.lipColors.find((l) => l.id === appearance.lipColor) || SALON_OPTIONS.lipColors[0];
  const shadowCol = SALON_OPTIONS.eyeshadowColors.find((e) => e.id === appearance.eyeshadow) || SALON_OPTIONS.eyeshadowColors[0];

  // Merge previewItem (for boutique try-on!) over equipped items
  const effective = { ...equipped };
  if (previewItem) {
    if (previewItem.category === 'dress') {
      effective.dress = previewItem.id;
      effective.top = null;
      effective.bottom = null;
    } else if (previewItem.category === 'top' || previewItem.category === 'bottom') {
      effective.dress = null;
      effective[previewItem.category] = previewItem.id;
    } else {
      effective[previewItem.category] = previewItem.id;
    }
  }

  const getItem = (id) => (id ? ITEMS.find((i) => i.id === id) : null);
  const dress = getItem(effective.dress);
  const top = getItem(effective.top);
  const bottom = getItem(effective.bottom);
  const shoes = getItem(effective.shoes);
  const bag = getItem(effective.bag);
  const accessory = getItem(effective.accessory);

  const renderBackHair = () => {
    switch (appearance.hairStyle) {
      case 'sleek':
        return (
          <path
            d="M72 58 C65 110, 62 155, 68 195 L132 195 C138 155, 135 110, 128 58 Z"
            fill={hairCol.shadow}
          />
        );
      case 'bob':
        return (
          <path
            d="M71 58 C64 88, 66 112, 76 118 L124 118 C134 112, 136 88, 129 58 Z"
            fill={hairCol.shadow}
          />
        );
      case 'bun':
        return (
          <g>
            <circle cx="100" cy="24" r="19" fill={hairCol.hex} stroke={hairCol.shadow} strokeWidth="2" />
            <ellipse cx="100" cy="36" rx="16" ry="5" fill="#ff5ca8" />
          </g>
        );
      case 'ponytail':
        return (
          <path
            d="M116 42 C145 48, 152 105, 138 168 C132 150, 128 115, 118 82 Z"
            fill={hairCol.hex}
            stroke={hairCol.shadow}
            strokeWidth="1.5"
          />
        );
      case 'curls':
        return (
          <g fill={hairCol.shadow}>
            <circle cx="66" cy="95" r="18" />
            <circle cx="134" cy="95" r="18" />
            <circle cx="62" cy="130" r="19" />
            <circle cx="138" cy="130" r="19" />
            <circle cx="68" cy="162" r="17" />
            <circle cx="132" cy="162" r="17" />
            <rect x="68" y="62" width="64" height="115" rx="20" />
          </g>
        );
      case 'waves':
      default:
        return (
          <path
            d="M72 56 C58 95, 68 128, 60 165 C57 182, 72 190, 82 184 L118 184 C128 190, 143 182, 140 165 C132 128, 142 95, 128 56 Z"
            fill={hairCol.shadow}
          />
        );
    }
  };

  const renderFrontHair = () => (
    <g>
      <path
        d="M71 68 C70 38, 130 38, 129 68 C120 52, 108 50, 100 54 C91 49, 79 54, 71 68 Z"
        fill={hairCol.hex}
      />
      <path
        d="M71 64 C66 78, 70 96, 75 104 C74 88, 76 74, 82 62 Z"
        fill={hairCol.hex}
      />
      <path
        d="M129 64 C134 78, 130 96, 125 104 C126 88, 124 74, 118 62 Z"
        fill={hairCol.hex}
      />
      {/* Hair shine */}
      <path
        d="M84 48 Q100 42 115 48"
        stroke="rgba(255,255,255,0.42)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );

  const renderBottom = () => {
    if (!bottom) return null;
    if (bottom.variant === 'skirt') {
      return (
        <g>
          <path
            d="M81 196 L119 196 L133 262 Q100 270 67 262 Z"
            fill={bottom.color}
            stroke="rgba(0,0,0,0.12)"
            strokeWidth="1.2"
          />
          <line x1="90" y1="200" x2="82" y2="262" stroke={bottom.accentColor} strokeWidth="1.2" opacity="0.5" />
          <line x1="100" y1="200" x2="100" y2="265" stroke={bottom.accentColor} strokeWidth="1.2" opacity="0.5" />
          <line x1="110" y1="200" x2="118" y2="262" stroke={bottom.accentColor} strokeWidth="1.2" opacity="0.5" />
          <rect x="80" y="194" width="40" height="6" rx="2" fill={bottom.accentColor} />
        </g>
      );
    }
    if (bottom.variant === 'shorts') {
      return (
        <g>
          <path
            d="M80 196 L120 196 L125 236 L104 236 L100 222 L96 236 L75 236 Z"
            fill={bottom.color}
            stroke="rgba(0,0,0,0.14)"
            strokeWidth="1.2"
          />
          <rect x="80" y="195" width="40" height="6" rx="2" fill={bottom.accentColor} />
        </g>
      );
    }
    // Jeans / trousers
    return (
      <g>
        <path
          d="M81 196 L119 196 L122 232 L117 346 L104 346 L100 238 L96 346 L83 346 L78 232 Z"
          fill={bottom.color}
          stroke={bottom.accentColor}
          strokeWidth="1.2"
        />
        <line x1="100" y1="196" x2="100" y2="220" stroke={bottom.accentColor} strokeWidth="1.5" />
      </g>
    );
  };

  const renderTop = () => {
    if (!top) return null;
    if (top.variant === 'jacket') {
      return (
        <g>
          {/* Inner shirt */}
          <path d="M84 128 L116 128 L119 198 L81 198 Z" fill={top.accentColor} />
          {/* Jacket lapels & sleeves */}
          <path
            d="M77 128 L93 128 L97 198 L77 198 Z"
            fill={top.color}
            stroke="rgba(0,0,0,0.18)"
            strokeWidth="1.2"
          />
          <path
            d="M123 128 L107 128 L103 198 L123 198 Z"
            fill={top.color}
            stroke="rgba(0,0,0,0.18)"
            strokeWidth="1.2"
          />
          {/* Sleeves */}
          <path d="M77 130 L61 182 L71 185 L82 146 Z" fill={top.color} />
          <path d="M123 130 L139 182 L129 185 L118 146 Z" fill={top.color} />
        </g>
      );
    }
    if (top.variant === 'crop') {
      return (
        <path
          d="M81 132 Q100 142 119 132 L121 174 Q100 179 79 174 Z"
          fill={top.color}
          stroke={top.accentColor}
          strokeWidth="1.5"
        />
      );
    }
    if (top.variant === 'blouse') {
      return (
        <g>
          <path d="M78 130 Q100 144 122 130 L121 198 L79 198 Z" fill={top.color} stroke={top.accentColor} strokeWidth="1.2" />
          <path d="M78 131 L63 176 L73 179 L83 145 Z" fill={top.color} />
          <path d="M122 131 L137 176 L127 179 L117 145 Z" fill={top.color} />
          <circle cx="100" cy="148" r="3" fill={top.accentColor} />
          <circle cx="100" cy="164" r="3" fill={top.accentColor} />
        </g>
      );
    }
    // Tank top
    return (
      <g>
        <path
          d="M84 126 L90 126 Q100 142 110 126 L116 126 L120 198 L80 198 Z"
          fill={top.color}
          stroke={top.accentColor}
          strokeWidth="1.3"
        />
      </g>
    );
  };

  const renderDress = () => {
    if (!dress) return null;
    if (dress.variant === 'gown') {
      return (
        <g>
          <path
            d="M83 130 Q100 142 117 130 L120 194 L144 352 Q100 364 56 352 L80 194 Z"
            fill={dress.color}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.2"
          />
          {/* Waistbelt */}
          <rect x="80" y="188" width="40" height="7" rx="3" fill={dress.accentColor} />
          {/* Shimmer highlights */}
          <path d="M92 204 L82 344" stroke={dress.accentColor} strokeWidth="2" opacity="0.35" />
          <path d="M108 204 L118 344" stroke={dress.accentColor} strokeWidth="2" opacity="0.35" />
        </g>
      );
    }
    if (dress.variant === 'a_line') {
      return (
        <g>
          <path
            d="M84 128 Q100 142 116 128 L119 190 L138 274 Q100 286 62 274 L81 190 Z"
            fill={dress.color}
            stroke="rgba(0,0,0,0.1)"
            strokeWidth="1.2"
          />
          <rect x="81" y="186" width="38" height="6" rx="3" fill={dress.accentColor} />
        </g>
      );
    }
    if (dress.variant === 'bodycon') {
      return (
        <g>
          <path
            d="M82 132 Q100 144 118 132 L121 195 C124 220, 122 252, 118 268 L82 268 C78 252, 76 220, 79 195 Z"
            fill={dress.color}
            stroke={dress.accentColor}
            strokeWidth="1.5"
          />
          <circle cx="92" cy="175" r="2" fill={dress.accentColor} opacity="0.7" />
          <circle cx="108" cy="212" r="2" fill={dress.accentColor} opacity="0.7" />
          <circle cx="96" cy="240" r="2" fill={dress.accentColor} opacity="0.7" />
        </g>
      );
    }
    // Mini dress
    return (
      <g>
        <path
          d="M84 128 Q100 142 116 128 L120 192 L132 254 Q100 264 68 254 L80 192 Z"
          fill={dress.color}
          stroke={dress.accentColor}
          strokeWidth="1.4"
        />
        <path d="M81 190 L119 190" stroke={dress.accentColor} strokeWidth="4" strokeLinecap="round" />
      </g>
    );
  };

  const renderShoes = () => {
    if (!shoes) return null;
    if (shoes.variant === 'boots') {
      return (
        <g>
          <path d="M82 318 L96 318 L97 368 L78 368 L80 354 Z" fill={shoes.color} stroke={shoes.accentColor} strokeWidth="1.2" />
          <path d="M104 318 L118 318 L120 354 L122 368 L103 368 Z" fill={shoes.color} stroke={shoes.accentColor} strokeWidth="1.2" />
        </g>
      );
    }
    if (shoes.variant === 'heels') {
      return (
        <g>
          <path d="M83 348 L96 348 L96 369 L81 369 Z" fill={shoes.color} />
          <path d="M104 348 L117 348 L119 369 L104 369 Z" fill={shoes.color} />
          <line x1="83" y1="354" x2="96" y2="354" stroke={shoes.accentColor} strokeWidth="2.5" />
          <line x1="104" y1="354" x2="117" y2="354" stroke={shoes.accentColor} strokeWidth="2.5" />
        </g>
      );
    }
    // Flats
    return (
      <g>
        <ellipse cx="89" cy="364" rx="9" ry="5" fill={shoes.color} stroke={shoes.accentColor} strokeWidth="1.2" />
        <ellipse cx="111" cy="364" rx="9" ry="5" fill={shoes.color} stroke={shoes.accentColor} strokeWidth="1.2" />
      </g>
    );
  };

  const renderBag = () => {
    if (!bag) return null;
    if (bag.variant === 'clutch') {
      return (
        <g transform="translate(132, 198)">
          <rect x="0" y="0" width="28" height="18" rx="4" fill={bag.color} stroke={bag.accentColor} strokeWidth="1.6" />
          <path d="M0 4 L14 11 L28 4" fill="none" stroke={bag.accentColor} strokeWidth="1.5" />
          <circle cx="14" cy="11" r="2.2" fill={bag.accentColor} />
        </g>
      );
    }
    // Tote bag
    return (
      <g transform="translate(130, 188)">
        <path d="M7 10 C7 -2, 23 -2, 23 10" fill="none" stroke={bag.accentColor} strokeWidth="2.5" />
        <path d="M2 10 L28 10 L31 38 L-1 38 Z" fill={bag.color} stroke={bag.accentColor} strokeWidth="1.4" />
        <circle cx="15" cy="20" r="3" fill={bag.accentColor} />
      </g>
    );
  };

  const renderAccessory = () => {
    if (!accessory) return null;
    if (accessory.variant === 'sunglasses') {
      return (
        <g>
          <rect x="80" y="69" width="17" height="11" rx="4" fill={accessory.color} stroke={accessory.accentColor} strokeWidth="1.5" />
          <rect x="103" y="69" width="17" height="11" rx="4" fill={accessory.color} stroke={accessory.accentColor} strokeWidth="1.5" />
          <line x1="97" y1="73" x2="103" y2="73" stroke={accessory.accentColor} strokeWidth="1.8" />
        </g>
      );
    }
    if (accessory.variant === 'tiara') {
      return (
        <path
          d="M81 45 L88 34 L95 42 L100 28 L105 42 L112 34 L119 45 Z"
          fill={accessory.color}
          stroke={accessory.accentColor}
          strokeWidth="1.5"
        />
      );
    }
    if (accessory.variant === 'scarf') {
      return (
        <g>
          <ellipse cx="100" cy="122" rx="16" ry="6" fill={accessory.color} stroke={accessory.accentColor} strokeWidth="1.2" />
          <path d="M106 124 L116 154 L106 156 L99 127 Z" fill={accessory.color} />
        </g>
      );
    }
    // Necklace / Choker
    return (
      <g>
        <path d="M88 122 Q100 132 112 122" fill="none" stroke={accessory.color} strokeWidth="3.5" strokeDasharray="3 2" />
        <circle cx="100" cy="129" r="3.5" fill={accessory.accentColor} />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 200 390"
      style={{ height, width: 'auto', maxWidth: '100%', filter: 'drop-shadow(0 12px 18px rgba(45,10,30,0.28))' }}
      aria-label="Аватар модниці"
    >
      {/* Subtle Floor Spotlight */}
      <ellipse cx="100" cy="370" rx="54" ry="11" fill="rgba(255,255,255,0.28)" />

      {/* Back Hair Layer */}
      {renderBackHair()}

      {/* Neck & Body Silhouette */}
      <rect x="93" y="101" width="14" height="26" rx="6" fill={skin.shadow} />

      {/* Arms */}
      <path d="M80 132 C68 156, 65 184, 64 210" stroke={skin.hex} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M120 132 C133 156, 136 182, 138 206" stroke={skin.hex} strokeWidth="10" strokeLinecap="round" fill="none" />

      {/* Legs */}
      <path d="M90 220 L89 356" stroke={skin.hex} strokeWidth="13" strokeLinecap="round" />
      <path d="M110 220 L111 356" stroke={skin.hex} strokeWidth="13" strokeLinecap="round" />

      {/* Torso Base */}
      <path
        d="M80 128 C78 152, 84 176, 81 196 C78 214, 82 228, 100 228 C118 228, 122 214, 119 196 C116 176, 122 152, 120 128 Z"
        fill={skin.hex}
      />

      {/* Shoes */}
      {renderShoes()}

      {/* Clothing: Either Dress OR Bottom + Top */}
      {dress ? (
        renderDress()
      ) : (
        <>
          {renderBottom()}
          {renderTop()}
        </>
      )}

      {/* Bag */}
      {renderBag()}

      {/* Head */}
      <ellipse cx="100" cy="76" rx="25" ry="30" fill={skin.hex} />
      {/* Soft blush */}
      <ellipse cx="84" cy="83" rx="5" ry="2.6" fill="#ff7eb6" opacity="0.34" />
      <ellipse cx="116" cy="83" rx="5" ry="2.6" fill="#ff7eb6" opacity="0.34" />

      {/* Eyeshadow */}
      <ellipse cx="89" cy="72" rx="6.5" ry="4" fill={shadowCol.hex} opacity="0.65" />
      <ellipse cx="111" cy="72" rx="6.5" ry="4" fill={shadowCol.hex} opacity="0.65" />

      {/* Eyes */}
      <ellipse cx="89" cy="74" rx="5" ry="3.8" fill="#ffffff" />
      <ellipse cx="111" cy="74" rx="5" ry="3.8" fill="#ffffff" />
      <circle cx="89" cy="74" r="2.8" fill={eyeCol.hex} />
      <circle cx="111" cy="74" r="2.8" fill={eyeCol.hex} />
      <circle cx="90" cy="73" r="1" fill="#ffffff" />
      <circle cx="112" cy="73" r="1" fill="#ffffff" />

      {/* Lashes & Brows */}
      <path d="M83 71 Q89 68 95 71" stroke="#221520" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M105 71 Q111 68 117 71" stroke="#221520" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M82 65 Q89 62 95 65" stroke={hairCol.shadow} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M105 65 Q111 62 118 65" stroke={hairCol.shadow} strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Nose */}
      <path d="M100 77 L99 83 L102 84" stroke={skin.shadow} strokeWidth="1.3" fill="none" strokeLinecap="round" />

      {/* Glamorous Lips */}
      <path
        d="M93 91 Q97 88 100 90 Q103 88 107 91 Q100 97 93 91 Z"
        fill={lipCol.hex}
      />

      {/* Front Hair */}
      {renderFrontHair()}

      {/* Accessories (sunglasses, tiara, necklace, scarf) */}
      {renderAccessory()}
    </svg>
  );
}
