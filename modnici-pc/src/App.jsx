import React, { useState, useEffect } from 'react';
import { useGameState } from './hooks/useGameState';
import { CITIES, QUESTS, salaryForLevel, xpForLevel } from './data/gameData';
import FashionistaDoll from './components/FashionistaDoll';
import ShoppingTab from './components/ShoppingTab';
import WardrobeTab from './components/WardrobeTab';
import SalonTab from './components/SalonTab';
import PartiesTab from './components/PartiesTab';
import DatingTab from './components/DatingTab';
import HomeAndSocialTab from './components/HomeAndSocialTab';
import {
  ShoppingBag,
  Shirt,
  Sparkles,
  PartyPopper,
  Heart,
  Trophy,
  Star,
  Gift,
  Moon,
  Sun,
  Save,
  Coins,
  Upload,
  RotateCcw,
  Coffee,
  X,
} from 'lucide-react';

export default function App() {
  const game = useGameState();
  const {
    state,
    toasts,
    styleScore,
    wardrobeScore,
    friendsScore,
    activeTags,
    setPlayerName,
    toggleDarkMode,
    refillEnergyCoffee,
    refillCharmPerfume,
    collectSalary,
    claimDailyGift,
    exportSave,
    importSave,
    resetGame,
  } = game;

  const [activeTab, setActiveTab] = useState('shopping');
  const [previewItem, setPreviewItem] = useState(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [salaryCountdown, setSalaryCountdown] = useState(0);

  // Apply dark mode body class
  useEffect(() => {
    document.body.classList.toggle('dark-theme', !!state.darkMode);
  }, [state.darkMode]);

  // Salary timer display
  useEffect(() => {
    const tick = () => {
      const elapsed = Date.now() - state.lastSalaryAt;
      const left = Math.max(0, Math.ceil((60000 - elapsed) / 1000));
      setSalaryCountdown(left);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [state.lastSalaryAt]);

  const currentCity = CITIES.find((c) => c.id === state.currentCity) || CITIES[0];
  const xpNeeded = xpForLevel(state.level);
  const xpPct = Math.min(100, Math.round((state.xp / xpNeeded) * 100));
  const today = new Date().toISOString().slice(0, 10);
  const dailyReady = state.lastDailyGiftDate !== today;
  const readyQuestsCount = QUESTS.filter((q) => !state.claimedQuests.includes(q.id) && q.check(state)).length;

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => importSave(String(reader.result || ''));
    reader.readAsText(file);
  };

  return (
    <div className="app-shell">
      {/* Top Game HUD */}
      <header className="top-hud">
        <div className="brand-cluster">
          <div className="brand-logo" onClick={() => setActiveTab('quests')} style={{ cursor: 'pointer' }}>
            <span className="brand-script">Модниці ✦</span>
            <span className="brand-sub">Новий сезон • ПК</span>
          </div>

          <div className="level-pill" title="Рівень та досвід">
            <div className="level-badge">{state.level}</div>
            <div className="xp-info">
              <div className="xp-name">
                <span>{state.playerName}</span>
                <span style={{ opacity: 0.8 }}>{state.xp}/{xpNeeded} XP</span>
              </div>
              <div className="xp-bar">
                <div className="xp-fill" style={{ width: `${xpPct}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="resources-bar">
          <button
            className="res-chip clickable"
            onClick={collectSalary}
            title="Натисни, щоб забрати зарплату"
          >
            <span>🪙 {state.coins}</span>
            <span style={{ fontSize: 11, color: salaryCountdown === 0 ? '#ffd43b' : '#ffd1e6', marginLeft: 2 }}>
              {salaryCountdown === 0 ? `+${salaryForLevel(state.level)}!` : `${salaryCountdown}с`}
            </span>
          </button>

          <div className="res-chip" title="Алмази (заробляються за рівні, завдання та подарунки)">
            💎 {state.diamonds}
          </div>

          <button
            className="res-chip clickable"
            onClick={refillEnergyCoffee}
            title="Енергія для пошуку в бутіках. Клік: випити лате (45 🪙) для повного відновлення"
          >
            ⚡ {state.energy}/{state.maxEnergy}
            <span className="res-plus" title="Відновити за 45 🪙">☕</span>
          </button>

          <button
            className="res-chip clickable"
            onClick={refillCharmPerfume}
            title="Чарівність для битв стилю і побачень. Клік: парфуми (60 🪙) для відновлення"
          >
            💖 {state.charm}/{state.maxCharm}
            <span className="res-plus" title="Відновити за 60 🪙">🌸</span>
          </button>

          <div className="res-chip" title="VIP-карти з вечірок">
            👑 {state.vipCards}
          </div>
        </div>

        {/* Utility Buttons */}
        <div className="hud-actions">
          <button
            className={`hud-btn ${dailyReady ? 'pulse-gift' : ''}`}
            onClick={claimDailyGift}
          >
            <Gift size={14} /> Подарунок дня
          </button>
          <button className="hud-btn" onClick={toggleDarkMode} title="Перемкнути тему">
            {state.darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button className="hud-btn" onClick={() => setShowSettingsModal(true)} title="Збереження та налаштування">
            <Save size={15} /> ПК-сейв
          </button>
        </div>
      </header>

      {/* Main Navigation Ribbon */}
      <nav className="nav-ribbon" aria-label="Розділи гри">
        <button
          className={`nav-tab ${activeTab === 'quests' ? 'active' : ''}`}
          onClick={() => { setActiveTab('quests'); setPreviewItem(null); }}
        >
          <Star size={16} /> Завдання
          {readyQuestsCount > 0 && <span className="nav-badge">{readyQuestsCount}</span>}
        </button>

        <button
          className={`nav-tab ${activeTab === 'shopping' ? 'active' : ''}`}
          onClick={() => { setActiveTab('shopping'); setPreviewItem(null); }}
        >
          <ShoppingBag size={16} /> Шопінг
        </button>

        <button
          className={`nav-tab ${activeTab === 'wardrobe' ? 'active' : ''}`}
          onClick={() => { setActiveTab('wardrobe'); setPreviewItem(null); }}
        >
          <Shirt size={16} /> Гардероб ({state.ownedItems.length})
        </button>

        <button
          className={`nav-tab ${activeTab === 'salon' ? 'active' : ''}`}
          onClick={() => { setActiveTab('salon'); setPreviewItem(null); }}
        >
          <Sparkles size={16} /> Салон краси
        </button>

        <button
          className={`nav-tab ${activeTab === 'parties' ? 'active' : ''}`}
          onClick={() => { setActiveTab('parties'); setPreviewItem(null); }}
        >
          <PartyPopper size={16} /> Вечірки
        </button>

        <button
          className={`nav-tab ${activeTab === 'dating' ? 'active' : ''}`}
          onClick={() => { setActiveTab('dating'); setPreviewItem(null); }}
        >
          <Heart size={16} /> Побачення
        </button>

        <button
          className={`nav-tab ${activeTab === 'social' ? 'active' : ''}`}
          onClick={() => { setActiveTab('social'); setPreviewItem(null); }}
        >
          <Trophy size={16} /> Рейтинг і Подружки
        </button>
      </nav>

      {/* Main Two-Column Game Workspace */}
      <main className="game-container">
        <div className="two-col-layout">
          {/* Left Persistent Fashionista Showcase */}
          <aside
            className="doll-stage"
            style={{
              background: `linear-gradient(180deg, ${currentCity.skyGradient[0]} 0%, ${currentCity.skyGradient[1]} 62%, ${currentCity.skyGradient[2]} 100%)`,
            }}
          >
            {/* Decorative City Skyline SVG (inspired by modnici.top) */}
            <svg className="doll-stage-skyline" viewBox="0 0 340 520" preserveAspectRatio="none">
              <circle cx="46" cy="52" r="2" fill="#fff" opacity="0.7" />
              <circle cx="290" cy="70" r="2.5" fill="#fff" opacity="0.8" />
              <circle cx="260" cy="36" r="1.5" fill="#fff" opacity="0.6" />
              <circle cx="72" cy="120" r="1.8" fill="#fff" opacity="0.5" />
              <path
                d="M0 520 L0 390 L28 390 L28 345 L58 345 L58 375 L82 375 L82 318 L112 318 L112 360 L144 360 L144 332 L176 332 L176 378 L210 378 L210 310 L240 310 L240 356 L276 356 L276 338 L312 338 L312 372 L340 372 L340 520 Z"
                fill="rgba(35, 6, 22, 0.42)"
              />
            </svg>

            <div className="doll-stage-content">
              <div className="doll-city-pill">
                {currentCity.emoji} {currentCity.name} • Слава ⭐ {state.fame}
              </div>

              {previewItem && (
                <div
                  style={{
                    background: '#ffd43b',
                    color: '#3b0924',
                    fontSize: 11,
                    fontWeight: 900,
                    padding: '3px 10px',
                    borderRadius: 999,
                    marginBottom: 4,
                  }}
                >
                  Примірка: {previewItem.name}
                </div>
              )}

              <FashionistaDoll
                appearance={state.appearance}
                equipped={state.equipped}
                previewItem={previewItem}
                height={335}
              />

              {/* Core 3 Battle Stats */}
              <div className="doll-stats-grid">
                <div className="doll-stat-box">
                  <div className="doll-stat-val">{styleScore}</div>
                  <div className="doll-stat-lbl">Стиль</div>
                </div>
                <div className="doll-stat-box">
                  <div className="doll-stat-val">{wardrobeScore}</div>
                  <div className="doll-stat-lbl">Шафа</div>
                </div>
                <div className="doll-stat-box">
                  <div className="doll-stat-val">{friendsScore}</div>
                  <div className="doll-stat-lbl">Подружки</div>
                </div>
              </div>

              {/* Active Outfit Tags */}
              <div className="tag-row">
                {Object.entries(activeTags).length === 0 ? (
                  <span className="tag-pill on-dark">Без тегів</span>
                ) : (
                  Object.entries(activeTags).map(([tag, count]) => (
                    <span key={tag} className="tag-pill on-dark">
                      #{tag} ×{count}
                    </span>
                  ))
                )}
              </div>

              {/* Quick Refill Actions */}
              <div style={{ display: 'flex', gap: 8, width: '100%', marginTop: 14 }}>
                <button
                  className="hud-btn"
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={collectSalary}
                >
                  <Coins size={13} /> {salaryCountdown === 0 ? `Зарплата +${salaryForLevel(state.level)}` : `Зарплата (${salaryCountdown}с)`}
                </button>
              </div>
            </div>
          </aside>

          {/* Right Dynamic Game Screen */}
          <section>
            {activeTab === 'quests' && <HomeAndSocialTab game={game} mode="quests" />}
            {activeTab === 'shopping' && (
              <ShoppingTab game={game} previewItem={previewItem} setPreviewItem={setPreviewItem} />
            )}
            {activeTab === 'wardrobe' && <WardrobeTab game={game} />}
            {activeTab === 'salon' && <SalonTab game={game} />}
            {activeTab === 'parties' && <PartiesTab game={game} />}
            {activeTab === 'dating' && (
              <DatingTab game={game} onGoParties={() => setActiveTab('parties')} />
            )}
            {activeTab === 'social' && <HomeAndSocialTab game={game} mode="social" />}
          </section>
        </div>
      </main>

      {/* Save / Settings Modal */}
      {showSettingsModal && (
        <div className="modal-backdrop" onClick={() => setShowSettingsModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 className="serif-title" style={{ fontSize: 22 }}>💾 Профіль та ПК-збереження</h3>
              <button className="btn-outline" style={{ padding: 6 }} onClick={() => setShowSettingsModal(false)}>
                <X size={16} />
              </button>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 800, marginBottom: 6 }}>
                Ім’я твоєї модниці:
              </label>
              <input
                type="text"
                value={state.playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 12,
                  border: '1.5px solid var(--border-soft)',
                  background: 'var(--bg-soft)',
                  color: 'var(--text-main)',
                  fontFamily: 'inherit',
                  fontWeight: 800,
                }}
              />
            </div>

            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>
              Гра автоматично зберігається локально у твоєму браузері після кожної дії. Ти також можеш зберегти резервну копію у файл на ПК.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="btn-pink" onClick={exportSave}>
                <Save size={16} /> Експортувати збереження (.json)
              </button>

              <label className="btn-outline" style={{ cursor: 'pointer', textAlign: 'center' }}>
                <Upload size={16} /> Завантажити збереження з файлу
                <input type="file" accept="application/json" style={{ display: 'none' }} onChange={handleImportFile} />
              </label>

              <button
                className="btn-outline"
                style={{ color: '#e03131', borderColor: 'rgba(224,49,49,0.4)' }}
                onClick={() => {
                  if (window.confirm('Точно почати гру з нуля? Усі речі та прогрес буде скинуто.')) {
                    resetGame();
                    setShowSettingsModal(false);
                  }
                }}
              >
                <RotateCcw size={15} /> Почати гру заново
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <div className="toast-stack">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-item ${t.type}`}>
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}
