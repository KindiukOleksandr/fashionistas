import React from 'react';
import { BOYFRIENDS, CITIES } from '../data/gameData';
import { Heart, Sparkles, Lock } from 'lucide-react';

export default function DatingTab({ game, onGoParties }) {
  const { state, activeTags, flirtOrDate } = game;
  const unlocked = state.stats.battlesWon >= 1;

  if (!unlocked) {
    return (
      <div className="glam-card">
        <div className="card-body" style={{ textAlign: 'center', padding: '42px 24px' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>💘</div>
          <h2 className="serif-title" style={{ marginBottom: 8 }}>
            Побачення відкриються після першої перемоги!
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 440, margin: '0 auto 20px' }}>
            Як і в оригінальних «Модницях», спочатку підкори свою першу Битву стилю на вечірці в Нью-Йорку — і хлопці самі звернуть на тебе увагу!
          </p>
          <button className="btn-pink" onClick={onGoParties}>
            🥂 Перейти до вечірок
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="glam-card">
      <div className="card-header">
        <div>
          <h2 className="serif-title">💘 Побачення та хлопці</h2>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Фліртуй, ходи на побачення та отримуй подарунки (монети й алмази)! Одягни річ улюбленого стилю хлопця, щоб отримати <strong>×1.5 сердечок</strong>.
          </p>
        </div>
      </div>

      <div className="card-body">
        <div className="cities-grid">
          {BOYFRIENDS.map((bf) => {
            const city = CITIES.find((c) => c.id === bf.cityId);
            const locked = state.level < (city?.unlockLevel || 1);
            const rel = state.boyfriends[bf.id] || { hearts: 0, level: 1 };
            const threshold = rel.level * 100;
            const pct = Math.min(100, Math.round((rel.hearts / threshold) * 100));
            const favMatched = (activeTags[bf.favoriteTag] || 0) >= 1;

            return (
              <div
                key={bf.id}
                style={{
                  background: 'var(--bg-soft)',
                  border: '1.5px solid var(--border-soft)',
                  borderRadius: 18,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 12,
                  opacity: locked ? 0.6 : 1,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: '50%',
                        background: bf.avatarBg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 26,
                        color: '#fff',
                        boxShadow: '0 6px 14px rgba(0,0,0,0.16)',
                      }}
                    >
                      {bf.emoji}
                    </div>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: 17 }}>{bf.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--pink-primary)', fontWeight: 800 }}>
                        {bf.role} • {city?.name}
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>{bf.bio}</p>

                  <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span className="tag-pill">
                      Улюблений стиль: #{bf.favoriteTag}
                    </span>
                    {favMatched && (
                      <span style={{ fontSize: 11, fontWeight: 900, color: '#20c997' }}>
                        ✓ Бонус ×1.5!
                      </span>
                    )}
                  </div>

                  {/* Relationship Heart Bar */}
                  <div style={{ marginTop: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 800, marginBottom: 4 }}>
                      <span>Рівень стосунків {rel.level}</span>
                      <span>
                        {rel.hearts}/{threshold} ❤️
                      </span>
                    </div>
                    <div style={{ height: 8, background: 'rgba(230,46,131,0.16)', borderRadius: 999, overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${pct}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #ff5ca8, #e03131)',
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                      Подарунок за рівень: +{bf.giftCoins} 🪙 та +{bf.giftDiamonds} 💎
                    </div>
                  </div>
                </div>

                {locked ? (
                  <button className="btn-outline" disabled style={{ width: '100%' }}>
                    <Lock size={13} /> Відкрий {city?.name} (рів. {city?.unlockLevel})
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      className="btn-outline"
                      style={{ flex: 1, fontSize: 12, padding: '8px 10px' }}
                      onClick={() => flirtOrDate(bf.id, 'flirt')}
                    >
                      😘 Флірт (-1 💖)
                    </button>
                    <button
                      className="btn-pink"
                      style={{ flex: 1.2, fontSize: 12, padding: '8px 10px' }}
                      onClick={() => flirtOrDate(bf.id, 'date')}
                    >
                      <Heart size={13} /> Побачення (-3 💖)
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
