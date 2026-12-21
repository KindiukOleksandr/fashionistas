import React from 'react';
import { AI_FRIENDS, LEADERBOARD_NPCS, QUESTS } from '../data/gameData';
import { CheckCircle2, Trophy, Users, Sparkles } from 'lucide-react';

export default function HomeAndSocialTab({ game, mode = 'quests' }) {
  const { state, claimQuest, recruitFriend } = game;

  if (mode === 'quests') {
    const activeQuests = QUESTS.filter((q) => !state.claimedQuests.includes(q.id));
    const completedCount = state.claimedQuests.length;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="glam-card">
          <div className="card-header">
            <div>
              <h2 className="serif-title">⭐ Завдання сезону</h2>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                Виконуй завдання, щоб швидко заробляти монети, алмази та піднімати рівень! Виконано: {completedCount}/{QUESTS.length}
              </p>
            </div>
          </div>
          <div className="card-body">
            {activeQuests.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 24 }}>
                <div style={{ fontSize: 40, marginBottom: 8 }}>👑</div>
                <div style={{ fontWeight: 900, fontSize: 17 }}>Усі стартові завдання сезону виконано!</div>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
                  Продовжуй підкорювати вечірки, збирати VIP-колекцію та підніматися на 1 місце в рейтингу слави!
                </p>
              </div>
            ) : (
              activeQuests.map((q) => {
                const isReady = q.check(state);
                return (
                  <div key={q.id} className={`quest-row ${isReady ? 'ready' : ''}`}>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: 15 }}>
                        {isReady ? '✨ ' : ''}
                        {q.title}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{q.desc}</div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--pink-primary)', marginTop: 5 }}>
                        Нагорода: +{q.reward.coins} 🪙 • +{q.reward.xp} XP • +{q.reward.diamonds} 💎
                      </div>
                    </div>
                    {isReady ? (
                      <button className="btn-gold" onClick={() => claimQuest(q.id)}>
                        <CheckCircle2 size={15} /> Забрати
                      </button>
                    ) : (
                      <span className="tag-pill">У процесі</span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Quick Career Stats */}
        <div className="glam-card">
          <div className="card-header">
            <h3 className="serif-title" style={{ fontSize: 20 }}>📊 Твоя кар’єра модниці</h3>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
              {[
                { label: 'Речей у шафі', val: state.ownedItems.length, icon: '👗' },
                { label: 'Перемог у битвах', val: state.stats.battlesWon, icon: '🏆' },
                { label: 'Вечірок підкорено', val: state.stats.partiesCompleted, icon: '🥂' },
                { label: 'Побачень', val: state.stats.datesDone, icon: '💘' },
                { label: 'Оглянуто стійок', val: state.stats.racksSearched, icon: '🛍️' },
                { label: 'Слава', val: state.fame, icon: '⭐' },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: 'var(--bg-soft)',
                    borderRadius: 14,
                    padding: 14,
                    textAlign: 'center',
                    border: '1px solid var(--border-soft)',
                  }}
                >
                  <div style={{ fontSize: 22 }}>{s.icon}</div>
                  <div style={{ fontWeight: 900, fontSize: 22, marginTop: 2 }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Friends Squad & Fame Leaderboard
  const allLeaderboard = [
    ...LEADERBOARD_NPCS.map((n) => ({ ...n, isPlayer: false })),
    {
      name: `${state.playerName} (Ти)`,
      city: 'Твій стиль',
      fame: state.fame,
      level: state.level,
      isPlayer: true,
    },
  ].sort((a, b) => b.fame - a.fame);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Friends Squad */}
      <div className="glam-card">
        <div className="card-header">
          <div>
            <h2 className="serif-title">👯‍♀️ Подружки ({state.friends.length}/{AI_FRIENDS.length})</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Запрошуй подружок у свою компанію — вони додають бали «Подружки» у кожній Битві стилю!
            </p>
          </div>
        </div>
        <div className="card-body">
          <div className="items-grid">
            {AI_FRIENDS.map((f) => {
              const recruited = state.friends.includes(f.id);
              const locked = state.level < f.unlockLevel;
              return (
                <div key={f.id} className={`item-card ${recruited ? 'equipped' : ''}`}>
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: '50%',
                      background: f.color,
                      color: '#fff',
                      fontWeight: 900,
                      fontSize: 22,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {f.name[0]}
                  </div>
                  <div className="item-name" style={{ minHeight: 'auto' }}>{f.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{f.city}</div>
                  <div className="item-style-pts">+{f.styleBonus} до Подружок</div>
                  {recruited ? (
                    <button className="btn-outline" style={{ width: '100%', padding: '6px 10px', fontSize: 12 }} disabled>
                      У команді ✓
                    </button>
                  ) : (
                    <button
                      className="btn-pink"
                      style={{ width: '100%', padding: '6px 10px', fontSize: 12 }}
                      disabled={locked}
                      onClick={() => recruitFriend(f.id)}
                    >
                      {locked ? `Рівень ${f.unlockLevel}` : `Запросити (${f.costCoins} 🪙)`}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fame Ranking */}
      <div className="glam-card">
        <div className="card-header">
          <h2 className="serif-title">🏆 Рейтинг слави</h2>
        </div>
        <div className="card-body">
          {allLeaderboard.map((entry, idx) => (
            <div
              key={`${entry.name}-${idx}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: 12,
                marginBottom: 6,
                background: entry.isPlayer ? 'linear-gradient(135deg, rgba(255,92,168,0.18), rgba(245,159,0,0.16))' : 'var(--bg-soft)',
                border: entry.isPlayer ? '1.5px solid var(--pink-primary)' : '1px solid var(--border-soft)',
                fontWeight: entry.isPlayer ? 900 : 700,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 28, fontWeight: 900, color: idx < 3 ? '#f59f00' : 'var(--text-muted)' }}>
                  #{idx + 1}
                </span>
                <span>{entry.name}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Рів. {entry.level}</span>
              </div>
              <span style={{ color: 'var(--pink-primary)', fontWeight: 900 }}>⭐ {entry.fame}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
