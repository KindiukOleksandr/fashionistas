import React, { useState } from 'react';
import { CATEGORIES, ITEMS, TAGS } from '../data/gameData';
import ItemIcon from './ItemIcon';
import { BookmarkPlus, Check } from 'lucide-react';

export default function WardrobeTab({ game }) {
  const { state, equipItem, saveCurrentOutfit, loadSavedOutfit } = game;
  const [catFilter, setCatFilter] = useState('all');
  const [tagFilter, setTagFilter] = useState('all');
  const [outfitName, setOutfitName] = useState('');

  const ownedList = state.ownedItems
    .map((id) => ITEMS.find((i) => i.id === id))
    .filter(Boolean);

  const filtered = ownedList.filter((item) => {
    if (catFilter !== 'all' && item.category !== catFilter) return false;
    if (tagFilter !== 'all' && !item.tags.includes(tagFilter)) return false;
    return true;
  });

  const equippedIds = Object.values(state.equipped).filter(Boolean);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="glam-card">
        <div className="card-header">
          <div>
            <h2 className="serif-title">👗 Мій гардероб ({ownedList.length} речей)</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Комбінуй речі за тегами стилю, щоб виконувати дрес-коди вечірок та вражати на побаченнях!
            </p>
          </div>
        </div>

        <div className="card-body">
          {/* Category Filters */}
          <div className="filter-bar">
            <button
              className={`filter-pill ${catFilter === 'all' ? 'active' : ''}`}
              onClick={() => setCatFilter('all')}
            >
              Усі ({ownedList.length})
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={`filter-pill ${catFilter === c.id ? 'active' : ''}`}
                onClick={() => setCatFilter(c.id)}
              >
                {c.icon} {c.label}
              </button>
            ))}
          </div>

          {/* Tag Filters */}
          <div className="filter-bar" style={{ marginBottom: 18 }}>
            <button
              className={`filter-pill ${tagFilter === 'all' ? 'active' : ''}`}
              onClick={() => setTagFilter('all')}
            >
              Будь-який стиль
            </button>
            {Object.values(TAGS).map((t) => (
              <button
                key={t}
                className={`filter-pill ${tagFilter === t ? 'active' : ''}`}
                onClick={() => setTagFilter(t)}
              >
                #{t}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)', fontSize: 14 }}>
              У цій категорії поки немає речей. Зазирни у розділ <strong>«Шопінг»</strong>!
            </div>
          ) : (
            <div className="items-grid">
              {filtered.map((item) => {
                const isEquipped = equippedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`item-card ${isEquipped ? 'equipped' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => equipItem(item.id)}
                  >
                    {item.vipOnly && <span className="item-badge-vip">VIP</span>}
                    <ItemIcon item={item} size={66} />
                    <div className="item-name">{item.name}</div>
                    <div className="item-style-pts">+{item.stylePoints} до стилю</div>
                    <div className="tag-row" style={{ marginTop: 0 }}>
                      {item.tags.map((t) => (
                        <span key={t} className="tag-pill">{t}</span>
                      ))}
                    </div>
                    <button
                      className={isEquipped ? 'btn-pink' : 'btn-outline'}
                      style={{ width: '100%', padding: '6px 10px', fontSize: 12, marginTop: 4 }}
                    >
                      {isEquipped ? (
                        <>
                          <Check size={13} /> Одягнено
                        </>
                      ) : (
                        'Одягнути'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Saved Outfits */}
      <div className="glam-card">
        <div className="card-header">
          <h3 className="serif-title" style={{ fontSize: 20 }}>✨ Збережені образи</h3>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Назва образу (напр. Паризький вечір)..."
              value={outfitName}
              onChange={(e) => setOutfitName(e.target.value)}
              style={{
                flex: 1,
                minWidth: 200,
                padding: '9px 14px',
                borderRadius: 999,
                border: '1.5px solid var(--border-soft)',
                background: 'var(--bg-soft)',
                color: 'var(--text-main)',
                fontFamily: 'inherit',
                fontWeight: 700,
              }}
            />
            <button
              className="btn-pink"
              onClick={() => {
                saveCurrentOutfit(outfitName);
                setOutfitName('');
              }}
            >
              <BookmarkPlus size={16} /> Зберегти поточний
            </button>
          </div>

          {state.savedOutfits.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Збережи улюблені комбінації, щоб миттєво перевдягатися перед вечірками.
            </p>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {state.savedOutfits.map((o) => (
                <button
                  key={o.id}
                  className="btn-outline"
                  onClick={() => loadSavedOutfit(o)}
                >
                  👗 {o.name} ({o.styleScore} ★)
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
