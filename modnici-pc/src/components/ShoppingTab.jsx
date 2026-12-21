import React, { useState } from 'react';
import { CITIES, ITEMS, VIP_BOUTIQUE } from '../data/gameData';
import ItemIcon from './ItemIcon';
import { Sparkles, ShoppingBag, Lock, ArrowLeft, Eye, Crown } from 'lucide-react';

export default function ShoppingTab({ game, previewItem, setPreviewItem }) {
  const { state, setCurrentCity, spendEnergyForRack, buyItem } = game;
  const [activeBoutique, setActiveBoutique] = useState(null);
  const [foundItems, setFoundItems] = useState([]);
  const [searchingRack, setSearchingRack] = useState(null);

  const selectedCity = CITIES.find((c) => c.id === state.currentCity) || CITIES[0];

  const openBoutique = (boutique) => {
    setActiveBoutique(boutique);
    setFoundItems([]);
    setPreviewItem(null);
  };

  const handleSearchRack = (rackIndex) => {
    if (!activeBoutique || searchingRack !== null) return;
    const ok = spendEnergyForRack(activeBoutique.energyCost);
    if (!ok) return;

    setSearchingRack(rackIndex);
    setTimeout(() => {
      const pool = ITEMS.filter((i) => i.boutiqueId === activeBoutique.id);
      // Shuffle and pick up to 4 items, giving occasional 30% discount
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      const picked = shuffled.slice(0, Math.min(4, shuffled.length)).map((item) => ({
        item,
        discount: Math.random() < 0.35 ? 0.3 : 0,
      }));
      setFoundItems(picked);
      setSearchingRack(null);
    }, 480);
  };

  if (activeBoutique) {
    const isVip = activeBoutique.id === VIP_BOUTIQUE.id;
    const allBoutiqueItems = ITEMS.filter((i) => i.boutiqueId === activeBoutique.id);

    return (
      <div className="glam-card">
        <div className="card-header">
          <div>
            <button
              className="btn-outline"
              style={{ marginBottom: 8, padding: '5px 12px', fontSize: 12 }}
              onClick={() => {
                setActiveBoutique(null);
                setPreviewItem(null);
              }}
            >
              <ArrowLeft size={14} /> До карти міст
            </button>
            <h2 className="serif-title">
              {isVip ? '👑 ' : '🛍️ '}
              {activeBoutique.name}
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
              {activeBoutique.desc} • Пошук стійки: <strong>{activeBoutique.energyCost} ⚡</strong>
            </p>
          </div>
          {previewItem && (
            <button className="btn-outline" onClick={() => setPreviewItem(null)}>
              Зняти примірку
            </button>
          )}
        </div>

        <div className="card-body">
          <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--pink-primary)', marginBottom: 4 }}>
            КРОК 1: ОГЛЯНЬ СТІЙКИ З ОДЯГОМ, ЩОБ ЗНАЙТИ РЕЧІ ТА ЗНИЖКИ -30%
          </div>

          <div className="racks-grid">
            {['Нова колекція', 'Стійка трендів', 'Розпродаж і рідкісне'].map((label, idx) => (
              <div
                key={label}
                className={`rack-box ${searchingRack === idx ? 'searching' : ''}`}
                onClick={() => handleSearchRack(idx)}
                role="button"
                tabIndex={0}
              >
                <div style={{ fontSize: 32, marginBottom: 6 }}>
                  {idx === 0 ? '👗' : idx === 1 ? '👠' : '✨'}
                </div>
                <div style={{ fontWeight: 900, fontSize: 15 }}>{label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', margin: '4px 0 10px' }}>
                  {searchingRack === idx ? 'Шукаємо найкраще...' : `Натисни, щоб оглянути (-${activeBoutique.energyCost} ⚡)`}
                </div>
                <span className="btn-pink" style={{ padding: '6px 14px', fontSize: 12 }}>
                  <Sparkles size={13} /> Шукати
                </span>
              </div>
            ))}
          </div>

          {foundItems.length > 0 ? (
            <>
              <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--text-main)', marginBottom: 12 }}>
                ЗНАЙДЕНІ РЕЧІ НА СТІЙЦІ ({foundItems.length}):
              </div>
              <div className="items-grid">
                {foundItems.map(({ item, discount }) => {
                  const owned = state.ownedItems.includes(item.id);
                  const finalPrice = Math.max(1, Math.round(item.price * (1 - discount)));
                  const vipCoins = Math.round((item.vipPriceCoins || 500) * (1 - discount));
                  const isPreview = previewItem?.id === item.id;

                  return (
                    <div key={item.id} className={`item-card ${isPreview ? 'equipped' : ''}`}>
                      {discount > 0 && <span className="item-badge-sale">-30%</span>}
                      {item.vipOnly && <span className="item-badge-vip">VIP</span>}
                      <ItemIcon item={item} size={68} />
                      <div className="item-name">{item.name}</div>
                      <div className="item-style-pts">+{item.stylePoints} до стилю</div>
                      <div className="tag-row" style={{ marginTop: 0 }}>
                        {item.tags.map((t) => (
                          <span key={t} className="tag-pill">{t}</span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', gap: 6, width: '100%', marginTop: 6 }}>
                        <button
                          className="btn-outline"
                          style={{ flex: 1, padding: '6px 8px', fontSize: 11 }}
                          onClick={() => setPreviewItem(isPreview ? null : item)}
                        >
                          <Eye size={12} /> {isPreview ? 'Зняти' : 'Примір.'}
                        </button>
                        {owned ? (
                          <button className="btn-outline" style={{ flex: 1, padding: '6px 8px', fontSize: 11 }} disabled>
                            У шафі ✓
                          </button>
                        ) : (
                          <button
                            className="btn-pink"
                            style={{ flex: 1.2, padding: '6px 8px', fontSize: 11 }}
                            onClick={() => buyItem(item, discount, false)}
                          >
                            {finalPrice} {item.currency === 'diamonds' ? '💎' : '🪙'}
                          </button>
                        )}
                      </div>

                      {item.vipOnly && !owned && (
                        <button
                          className="btn-gold"
                          style={{ width: '100%', padding: '6px 8px', fontSize: 11 }}
                          onClick={() => buyItem(item, discount, true)}
                        >
                          <Crown size={12} /> 1 VIP-карта + {vipCoins} 🪙
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div
              style={{
                background: 'var(--bg-soft)',
                borderRadius: 16,
                padding: 18,
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: 13,
              }}
            >
              Обери будь-яку стійку вище, щоб знайти речі з колекції «{activeBoutique.name}» ({allBoutiqueItems.length} унікальних позицій у бутіку).
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* VIP Boutique Banner */}
      <div
        className="glam-card"
        style={{
          background: 'linear-gradient(135deg, #3c0c27 0%, #861657 55%, #b86b00 100%)',
          color: '#fff',
          padding: '18px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: '0.14em', color: '#ffd43b' }}>
            ЕКСКЛЮЗИВНИЙ ДОСТУП • У ТЕБЕ {state.vipCards} VIP-КАРТ
          </div>
          <h3 className="serif-title" style={{ color: '#fff', fontSize: 22, marginTop: 2 }}>
            👑 {VIP_BOUTIQUE.name}
          </h3>
          <p style={{ fontSize: 13, color: '#ffe3f1', marginTop: 3 }}>
            Купуй легендарні сукні та корони за VIP-карти (виграються на вечірках) або алмази!
          </p>
        </div>
        <button className="btn-gold" onClick={() => openBoutique(VIP_BOUTIQUE)}>
          <ShoppingBag size={16} /> Зайти у VIP Бутік
        </button>
      </div>

      {/* Selected City Boutiques */}
      <div className="glam-card">
        <div className="card-header">
          <div>
            <h2 className="serif-title">
              {selectedCity.emoji} Бутіки: {selectedCity.name}
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{selectedCity.subtitle}</p>
          </div>
        </div>
        <div className="card-body">
          <div className="cities-grid">
            {selectedCity.boutiques.map((b) => {
              const count = ITEMS.filter((i) => i.boutiqueId === b.id).length;
              const ownedCount = ITEMS.filter((i) => i.boutiqueId === b.id && state.ownedItems.includes(i.id)).length;
              return (
                <div
                  key={b.id}
                  style={{
                    background: 'var(--bg-soft)',
                    border: '1.5px solid var(--border-soft)',
                    borderRadius: 16,
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 900, fontSize: 17 }}>{b.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--pink-primary)', fontWeight: 800 }}>{b.style}</div>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>{b.desc}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-muted)' }}>
                      Зібрано: {ownedCount}/{count}
                    </span>
                    <button className="btn-pink" style={{ padding: '7px 14px', fontSize: 12 }} onClick={() => openBoutique(b)}>
                      У бутік →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* World Map — 7 Cities */}
      <div className="glam-card">
        <div className="card-header">
          <h2 className="serif-title">🗺️ Карта міст (7 столиць моди)</h2>
        </div>
        <div className="card-body">
          <div className="cities-grid">
            {CITIES.map((city) => {
              const locked = state.level < city.unlockLevel;
              const isCurrent = state.currentCity === city.id;
              return (
                <div
                  key={city.id}
                  className={`city-card ${locked ? 'locked' : ''}`}
                  style={{
                    background: `linear-gradient(145deg, ${city.skyGradient[0]}, ${city.skyGradient[2]})`,
                    boxShadow: isCurrent ? '0 0 0 3px #ff5ca8' : undefined,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 26 }}>{city.emoji}</span>
                      {locked ? (
                        <span style={{ fontSize: 11, fontWeight: 900, background: 'rgba(0,0,0,0.45)', padding: '3px 9px', borderRadius: 999 }}>
                          <Lock size={11} style={{ verticalAlign: 'middle' }} /> Рівень {city.unlockLevel}
                        </span>
                      ) : isCurrent ? (
                        <span style={{ fontSize: 11, fontWeight: 900, background: '#ffd43b', color: '#3b0924', padding: '3px 9px', borderRadius: 999 }}>
                          Ти тут ★
                        </span>
                      ) : null}
                    </div>
                    <div style={{ fontWeight: 900, fontSize: 18, marginTop: 6 }}>{city.name}</div>
                    <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>{city.subtitle}</div>
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <button
                      className="btn-pink"
                      style={{
                        width: '100%',
                        padding: '7px 12px',
                        fontSize: 12,
                        background: isCurrent ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.92)',
                        color: isCurrent ? '#fff' : '#8e1b52',
                        boxShadow: 'none',
                      }}
                      disabled={locked}
                      onClick={() => setCurrentCity(city.id)}
                    >
                      {locked ? `Відкриється на ${city.unlockLevel} рівні` : isCurrent ? 'Обране місто' : 'Полетіти сюди ✈️'}
                    </button>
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
