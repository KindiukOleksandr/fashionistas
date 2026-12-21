import React from 'react';
import { SALON_OPTIONS } from '../data/gameData';

export default function SalonTab({ game }) {
  const { state, updateAppearance } = game;
  const { appearance, ownedHairStyles } = state;

  return (
    <div className="glam-card">
      <div className="card-header">
        <div>
          <h2 className="serif-title">💄 Салон краси</h2>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Змінюй зачіску, колір волосся, відтінок шкіри та макіяж — усі зміни одразу видно на твоїй модниці!
          </p>
        </div>
      </div>

      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        {/* Hairstyles */}
        <div>
          <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 10 }}>Зачіски</div>
          <div className="filter-bar">
            {SALON_OPTIONS.hairStyles.map((h) => {
              const owned = ownedHairStyles.includes(h.id) || h.price === 0;
              const active = appearance.hairStyle === h.id;
              return (
                <button
                  key={h.id}
                  className={`filter-pill ${active ? 'active' : ''}`}
                  onClick={() =>
                    updateAppearance(
                      { hairStyle: h.id },
                      owned ? 0 : h.price,
                      h.currency,
                      h.id
                    )
                  }
                >
                  💇‍♀️ {h.name} {!owned && `(${h.price} ${h.currency === 'diamonds' ? '💎' : '🪙'})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hair Color */}
        <div>
          <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 10 }}>Колір волосся</div>
          <div className="swatch-row">
            {SALON_OPTIONS.hairColors.map((c) => (
              <button
                key={c.id}
                title={c.name}
                className={`swatch-btn ${appearance.hairColor === c.id ? 'active' : ''}`}
                style={{ background: c.hex }}
                onClick={() => updateAppearance({ hairColor: c.id })}
              />
            ))}
          </div>
        </div>

        {/* Skin Tone */}
        <div>
          <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 10 }}>Відтінок шкіри</div>
          <div className="swatch-row">
            {SALON_OPTIONS.skinTones.map((s) => (
              <button
                key={s.id}
                title={s.name}
                className={`swatch-btn ${appearance.skinTone === s.id ? 'active' : ''}`}
                style={{ background: s.hex }}
                onClick={() => updateAppearance({ skinTone: s.id })}
              />
            ))}
          </div>
        </div>

        {/* Eyes */}
        <div>
          <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 10 }}>Колір очей</div>
          <div className="swatch-row">
            {SALON_OPTIONS.eyeColors.map((e) => (
              <button
                key={e.id}
                title={e.name}
                className={`swatch-btn ${appearance.eyeColor === e.id ? 'active' : ''}`}
                style={{ background: e.hex }}
                onClick={() => updateAppearance({ eyeColor: e.id })}
              />
            ))}
          </div>
        </div>

        {/* Eyeshadow */}
        <div>
          <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 10 }}>Тіні для повік</div>
          <div className="swatch-row">
            {SALON_OPTIONS.eyeshadowColors.map((e) => (
              <button
                key={e.id}
                title={e.name}
                className={`swatch-btn ${appearance.eyeshadow === e.id ? 'active' : ''}`}
                style={{ background: e.hex }}
                onClick={() => updateAppearance({ eyeshadow: e.id })}
              />
            ))}
          </div>
        </div>

        {/* Lipstick */}
        <div>
          <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 10 }}>Помада</div>
          <div className="swatch-row">
            {SALON_OPTIONS.lipColors.map((l) => (
              <button
                key={l.id}
                title={l.name}
                className={`swatch-btn ${appearance.lipColor === l.id ? 'active' : ''}`}
                style={{ background: l.hex }}
                onClick={() => updateAppearance({ lipColor: l.id })}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
