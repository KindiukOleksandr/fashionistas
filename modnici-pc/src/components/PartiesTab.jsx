import React, { useState } from 'react';
import { CITIES, PARTIES } from '../data/gameData';
import { Swords, Trophy, Lock, CheckCircle2, Sparkles } from 'lucide-react';

export default function PartiesTab({ game }) {
  const { state, activeTags, runStyleBattle } = game;
  const [selectedPartyId, setSelectedPartyId] = useState(PARTIES[0].id);
  const [lastBattle, setLastBattle] = useState(null);

  const selectedParty = PARTIES.find((p) => p.id === selectedPartyId) || PARTIES[0];
  const progress = state.partyProgress[selectedParty.id] || { wins: 0, completedCount: 0 };
  const currentRivalIndex = Math.min(2, progress.wins);
  const currentRival = selectedParty.rivals[currentRivalIndex];

  const tagCount = activeTags[selectedParty.dressCodeTag] || 0;
  const dressCodeMet = tagCount >= selectedParty.dressCodeCount;
  const partyLocked = state.level < selectedParty.unlockLevel;

  const handleBattle = () => {
    const result = runStyleBattle(selectedParty.id, currentRivalIndex);
    if (result) {
      setLastBattle(result);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Active Party Arena */}
      <div className="glam-card">
        <div className="card-header">
          <div>
            <h2 className="serif-title">🥂 {selectedParty.name}</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{selectedParty.desc}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: 'var(--pink-primary)' }}>
              ПРОГРЕС ВЕЧІРКИ: {progress.wins} / 3
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              Підкорено разів: {progress.completedCount}
            </div>
          </div>
        </div>

        <div className="card-body">
          {/* Dress Code Banner */}
          <div
            style={{
              background: dressCodeMet ? 'rgba(32, 201, 151, 0.14)' : 'rgba(245, 159, 0, 0.14)',
              border: `1.5px solid ${dressCodeMet ? '#20c997' : '#f59f00'}`,
              borderRadius: 14,
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
              marginBottom: 16,
            }}
          >
            <div>
              <div style={{ fontWeight: 900, fontSize: 14 }}>
                {dressCodeMet ? '✅ Дрес-код виконано! (+35% до Стилю в битві)' : '⚠️ Дрес-код вечірки'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                Потрібно одягти: <strong>{selectedParty.dressCodeCount}+ речі</strong> з тегом{' '}
                <strong>#{selectedParty.dressCodeTag}</strong> (зараз на тобі: {tagCount}).
              </div>
            </div>
            <div style={{ fontSize: 12, fontWeight: 900, color: 'var(--pink-primary)' }}>
              Нагорода: +{selectedParty.rewards.coins} 🪙 • +{selectedParty.rewards.fame} ★ • +{selectedParty.rewards.vipCard} VIP
            </div>
          </div>

          {/* Battle Showdown Box */}
          <div className="battle-arena">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: '0.14em', color: '#ffd43b' }}>
                  РАУНД {currentRivalIndex + 1} ІЗ 3 • БИТВА СТИЛЮ
                </div>
                <div style={{ fontSize: 22, fontWeight: 900, marginTop: 2 }}>
                  Суперниця: {currentRival.name}{' '}
                  <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.8 }}>({currentRival.title})</span>
                </div>
                <div style={{ fontSize: 12, color: '#ffd6e7', marginTop: 4 }}>
                  Її параметри: Стиль {currentRival.style} • Шафа {currentRival.wardrobe} • Подружки {currentRival.friends}
                </div>
              </div>

              <button
                className="btn-gold"
                disabled={partyLocked}
                onClick={handleBattle}
                style={{ padding: '12px 22px', fontSize: 15 }}
              >
                <Swords size={18} /> Битва стилю (-{selectedParty.charmPerBattle} 💖)
              </button>
            </div>

            {lastBattle && (
              <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.18)' }}>
                <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 8, color: lastBattle.playerWon ? '#63e6be' : '#ffa8a8' }}>
                  {lastBattle.playerWon
                    ? `🏆 Ти перемогла ${lastBattle.rival.name}!${lastBattle.dressCodeMet ? ` (Бонус дрес-коду +${lastBattle.dressBonus})` : ''}`
                    : `💔 ${lastBattle.rival.name} перемогла. Покращ стиль, гардероб або запроси подружок!`}
                </div>
                {lastBattle.rounds.map((r) => (
                  <div key={r.label} className="battle-round-row">
                    <div style={{ fontWeight: 900, color: r.won ? '#63e6be' : '#ffa8a8' }}>
                      Ти: {r.player} {r.won ? '✓' : ''}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.85 }}>{r.label}</div>
                    <div style={{ textAlign: 'right', fontWeight: 800, opacity: 0.9 }}>
                      {lastBattle.rival.name}: {r.rival}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* All Parties Selector */}
          <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 10 }}>Усі вечірки сезону:</div>
          <div className="cities-grid">
            {PARTIES.map((p) => {
              const city = CITIES.find((c) => c.id === p.cityId);
              const locked = state.level < p.unlockLevel;
              const prog = state.partyProgress[p.id] || { wins: 0, completedCount: 0 };
              const active = p.id === selectedPartyId;
              return (
                <div
                  key={p.id}
                  onClick={() => {
                    if (!locked) {
                      setSelectedPartyId(p.id);
                      setLastBattle(null);
                    }
                  }}
                  style={{
                    background: active ? 'var(--bg-soft)' : 'var(--bg-card)',
                    border: `2px solid ${active ? 'var(--pink-primary)' : 'var(--border-soft)'}`,
                    borderRadius: 16,
                    padding: 14,
                    cursor: locked ? 'not-allowed' : 'pointer',
                    opacity: locked ? 0.6 : 1,
                    transition: 'all 0.16s ease',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--pink-primary)' }}>
                      {city?.emoji} {city?.name}
                    </span>
                    {locked ? (
                      <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-muted)' }}>
                        <Lock size={11} style={{ verticalAlign: 'middle' }} /> Рів. {p.unlockLevel}
                      </span>
                    ) : prog.completedCount > 0 ? (
                      <span style={{ fontSize: 11, fontWeight: 800, color: '#20c997' }}>
                        <CheckCircle2 size={12} style={{ verticalAlign: 'middle' }} /> x{prog.completedCount}
                      </span>
                    ) : null}
                  </div>
                  <div style={{ fontWeight: 900, fontSize: 15 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                    Дрес-код: <strong>#{p.dressCodeTag}</strong> ({p.dressCodeCount}+)
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--pink-deep)', marginTop: 8 }}>
                    <Trophy size={11} style={{ verticalAlign: 'middle' }} /> +{p.rewards.coins} 🪙 • +{p.rewards.vipCard} VIP
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
