import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ITEMS,
  SALON_OPTIONS,
  QUESTS,
  AI_FRIENDS,
  PARTIES,
  BOYFRIENDS,
  xpForLevel,
  salaryForLevel,
} from '../data/gameData';

const SAVE_KEY = 'modnici_pc_save_v1';

export const DEFAULT_STATE = {
  playerName: 'Модниця',
  level: 1,
  xp: 0,
  coins: 450,
  diamonds: 12,
  energy: 30,
  maxEnergy: 30,
  charm: 10,
  maxCharm: 10,
  vipCards: 0,
  fame: 10,
  currentCity: 'ny',
  ownedItems: ['top_starter_pink', 'bot_starter_jeans', 'shoe_starter_flats'],
  ownedHairStyles: ['waves', 'sleek'],
  equipped: {
    dress: null,
    top: 'top_starter_pink',
    bottom: 'bot_starter_jeans',
    shoes: 'shoe_starter_flats',
    bag: null,
    accessory: null,
  },
  appearance: {
    skinTone: 'peach',
    hairStyle: 'waves',
    hairColor: 'blonde',
    eyeColor: 'blue',
    lipColor: 'rose',
    eyeshadow: 'pink',
  },
  savedOutfits: [],
  friends: [],
  boyfriends: {}, // { [id]: { hearts: 0, level: 1, giftsClaimed: 0 } }
  partyProgress: {}, // { [partyId]: { wins: 0, completedCount: 0 } }
  claimedQuests: [],
  lastSalaryAt: Date.now() - 60000, // Ready to collect on start!
  lastDailyGiftDate: null,
  dailyStreak: 0,
  darkMode: false,
  stats: {
    racksSearched: 0,
    salonVisits: 0,
    battlesWon: 0,
    battlesPlayed: 0,
    partiesCompleted: 0,
    datesDone: 0,
  },
};

export function useGameState() {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        equipped: { ...DEFAULT_STATE.equipped, ...(parsed.equipped || {}) },
        appearance: { ...DEFAULT_STATE.appearance, ...(parsed.appearance || {}) },
        stats: { ...DEFAULT_STATE.stats, ...(parsed.stats || {}) },
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  const [toasts, setToasts] = useState([]);

  const notify = useCallback((text, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  // Passive regeneration loop (single-player friendly pace)
  useEffect(() => {
    const energyTimer = setInterval(() => {
      setState((prev) => {
        if (prev.energy >= prev.maxEnergy) return prev;
        return { ...prev, energy: Math.min(prev.maxEnergy, prev.energy + 1) };
      });
    }, 7000);

    const charmTimer = setInterval(() => {
      setState((prev) => {
        if (prev.charm >= prev.maxCharm) return prev;
        return { ...prev, charm: Math.min(prev.maxCharm, prev.charm + 1) };
      });
    }, 10000);

    return () => {
      clearInterval(energyTimer);
      clearInterval(charmTimer);
    };
  }, []);

  // Helper to apply XP & handle level-ups cleanly
  const applyXpGain = useCallback((prev, gainXp) => {
    let level = prev.level;
    let xp = prev.xp + gainXp;
    let coins = prev.coins;
    let diamonds = prev.diamonds;
    let maxEnergy = prev.maxEnergy;
    let maxCharm = prev.maxCharm;
    let leveledUp = false;

    while (xp >= xpForLevel(level)) {
      xp -= xpForLevel(level);
      level += 1;
      leveledUp = true;
      coins += 150 + level * 40;
      diamonds += 3;
      maxEnergy += 2;
      maxCharm += 1;
    }

    if (leveledUp) {
      notify(`🎉 Новий рівень ${level}! +${3} 💎, повна Енергія та Чарівність!`, 'levelup');
    }

    return {
      ...prev,
      level,
      xp,
      coins,
      diamonds,
      maxEnergy,
      maxCharm,
      energy: leveledUp ? maxEnergy : prev.energy,
      charm: leveledUp ? maxCharm : prev.charm,
    };
  }, [notify]);

  // Derived stats
  const equippedItemsList = useMemo(() => {
    const list = [];
    Object.values(state.equipped).forEach((id) => {
      if (!id) return;
      const item = ITEMS.find((i) => i.id === id);
      if (item) list.push(item);
    });
    return list;
  }, [state.equipped]);

  const styleScore = useMemo(() => {
    return equippedItemsList.reduce((acc, item) => acc + item.stylePoints, 0);
  }, [equippedItemsList]);

  const wardrobeScore = useMemo(() => {
    return state.ownedItems.reduce((acc, id) => {
      const item = ITEMS.find((i) => i.id === id);
      return acc + (item ? item.stylePoints : 0);
    }, 0);
  }, [state.ownedItems]);

  const friendsScore = useMemo(() => {
    const base = 12;
    const fromSquad = state.friends.reduce((acc, fid) => {
      const f = AI_FRIENDS.find((x) => x.id === fid);
      return acc + (f ? f.styleBonus : 0);
    }, 0);
    return base + fromSquad;
  }, [state.friends]);

  const activeTags = useMemo(() => {
    const counts = {};
    equippedItemsList.forEach((item) => {
      item.tags.forEach((t) => {
        counts[t] = (counts[t] || 0) + 1;
      });
    });
    return counts;
  }, [equippedItemsList]);

  // Actions
  const setPlayerName = (name) => {
    const trimmed = name.trim().slice(0, 20) || 'Модниця';
    setState((prev) => ({ ...prev, playerName: trimmed }));
  };

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const setCurrentCity = (cityId) => {
    setState((prev) => ({ ...prev, currentCity: cityId }));
  };

  const equipItem = (itemId) => {
    const item = ITEMS.find((i) => i.id === itemId);
    if (!item) return;
    setState((prev) => {
      const nextEq = { ...prev.equipped };
      if (item.category === 'dress') {
        nextEq.dress = nextEq.dress === itemId ? null : itemId;
        if (nextEq.dress) {
          nextEq.top = null;
          nextEq.bottom = null;
        } else {
          // Restore default top/bottom if unequipping dress
          const fallbackTop = prev.ownedItems.find((id) => ITEMS.find((i) => i.id === id)?.category === 'top') || null;
          const fallbackBot = prev.ownedItems.find((id) => ITEMS.find((i) => i.id === id)?.category === 'bottom') || null;
          nextEq.top = fallbackTop;
          nextEq.bottom = fallbackBot;
        }
      } else if (item.category === 'top' || item.category === 'bottom') {
        nextEq.dress = null;
        nextEq[item.category] = itemId;
        if (item.category === 'top' && !nextEq.bottom) {
          nextEq.bottom = prev.ownedItems.find((id) => ITEMS.find((i) => i.id === id)?.category === 'bottom') || null;
        }
        if (item.category === 'bottom' && !nextEq.top) {
          nextEq.top = prev.ownedItems.find((id) => ITEMS.find((i) => i.id === id)?.category === 'top') || null;
        }
      } else {
        nextEq[item.category] = nextEq[item.category] === itemId ? null : itemId;
      }
      return { ...prev, equipped: nextEq };
    });
  };

  const buyItem = (item, discount = 0, useVipCard = false) => {
    if (state.ownedItems.includes(item.id)) {
      equipItem(item.id);
      notify(`«${item.name}» вже в гардеробі — приміряно!`, 'info');
      return true;
    }

    if (item.vipOnly && useVipCard) {
      if (state.vipCards < 1) {
        notify('Потрібна VIP-карта (вигравай вечірки, щоб отримати)!', 'error');
        return false;
      }
      const coinPrice = Math.round((item.vipPriceCoins || 500) * (1 - discount));
      if (state.coins < coinPrice) {
        notify(`Недостатньо монет (потрібно ${coinPrice} 🪙)!`, 'error');
        return false;
      }
      setState((prev) => {
        const updated = applyXpGain(
          {
            ...prev,
            vipCards: prev.vipCards - 1,
            coins: prev.coins - coinPrice,
            ownedItems: [...prev.ownedItems, item.id],
          },
          25
        );
        return updated;
      });
      equipItem(item.id);
      notify(`✨ Куплено VIP-річ «${item.name}» за VIP-карту!`, 'success');
      return true;
    }

    const finalPrice = Math.max(1, Math.round(item.price * (1 - discount)));
    if (item.currency === 'diamonds') {
      if (state.diamonds < finalPrice) {
        notify(`Недостатньо алмазів (потрібно ${finalPrice} 💎)!`, 'error');
        return false;
      }
      setState((prev) =>
        applyXpGain(
          {
            ...prev,
            diamonds: prev.diamonds - finalPrice,
            ownedItems: [...prev.ownedItems, item.id],
          },
          20
        )
      );
    } else {
      if (state.coins < finalPrice) {
        notify(`Недостатньо монет (потрібно ${finalPrice} 🪙)!`, 'error');
        return false;
      }
      setState((prev) =>
        applyXpGain(
          {
            ...prev,
            coins: prev.coins - finalPrice,
            ownedItems: [...prev.ownedItems, item.id],
          },
          12
        )
      );
    }
    equipItem(item.id);
    notify(`🛍️ Куплено «${item.name}» (+${item.stylePoints} до стилю)!`, 'success');
    return true;
  };

  const spendEnergyForRack = (cost) => {
    if (state.energy < cost) {
      notify('Недостатньо енергії! Випий каву або зачекай кілька секунд ⚡', 'error');
      return false;
    }
    setState((prev) =>
      applyXpGain(
        {
          ...prev,
          energy: prev.energy - cost,
          stats: { ...prev.stats, racksSearched: prev.stats.racksSearched + 1 },
        },
        6
      )
    );
    return true;
  };

  const refillEnergyCoffee = () => {
    const cost = 45;
    if (state.energy >= state.maxEnergy) {
      notify('Енергія вже повна!', 'info');
      return;
    }
    if (state.coins < cost) {
      notify(`На лате потрібно ${cost} монет!`, 'error');
      return;
    }
    setState((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      energy: prev.maxEnergy,
    }));
    notify('☕ Ванільний лате відновив усю Енергію!', 'success');
  };

  const refillCharmPerfume = () => {
    const cost = 60;
    if (state.charm >= state.maxCharm) {
      notify('Чарівність вже повна!', 'info');
      return;
    }
    if (state.coins < cost) {
      notify(`На парфуми потрібно ${cost} монет!`, 'error');
      return;
    }
    setState((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      charm: prev.maxCharm,
    }));
    notify('🌸 Французькі парфуми відновили всю Чарівність!', 'success');
  };

  const collectSalary = () => {
    const now = Date.now();
    const cooldownMs = 60000; // 60 seconds in single-player PC edition
    if (now - state.lastSalaryAt < cooldownMs) {
      const left = Math.ceil((cooldownMs - (now - state.lastSalaryAt)) / 1000);
      notify(`Зарплата буде готова через ${left} сек.`, 'info');
      return;
    }
    const amount = salaryForLevel(state.level);
    setState((prev) => ({
      ...prev,
      coins: prev.coins + amount,
      lastSalaryAt: now,
    }));
    notify(`💰 Отримано зарплату: +${amount} монет!`, 'success');
  };

  const claimDailyGift = () => {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastDailyGiftDate === today) {
      notify('Сьогоднішній подарунок дня вже отримано! Повертайся завтра 💖', 'info');
      return false;
    }
    const nextStreak = state.dailyStreak + 1;
    const bonusCoins = 250 + nextStreak * 60;
    const bonusDiamonds = 3 + (nextStreak % 3);
    setState((prev) => ({
      ...prev,
      coins: prev.coins + bonusCoins,
      diamonds: prev.diamonds + bonusDiamonds,
      energy: prev.maxEnergy,
      charm: prev.maxCharm,
      lastDailyGiftDate: today,
      dailyStreak: nextStreak,
    }));
    notify(`🎁 Подарунок дня #${nextStreak}: +${bonusCoins} 🪙, +${bonusDiamonds} 💎!`, 'success');
    return true;
  };

  const updateAppearance = (patch, cost = 0, currency = 'coins', unlockHairId = null) => {
    if (unlockHairId && !state.ownedHairStyles.includes(unlockHairId)) {
      if (currency === 'diamonds' && state.diamonds < cost) {
        notify(`Потрібно ${cost} алмазів 💎!`, 'error');
        return false;
      }
      if (currency === 'coins' && state.coins < cost) {
        notify(`Потрібно ${cost} монет 🪙!`, 'error');
        return false;
      }
    }
    setState((prev) => ({
      ...prev,
      coins: unlockHairId && currency === 'coins' && !prev.ownedHairStyles.includes(unlockHairId) ? prev.coins - cost : prev.coins,
      diamonds: unlockHairId && currency === 'diamonds' && !prev.ownedHairStyles.includes(unlockHairId) ? prev.diamonds - cost : prev.diamonds,
      ownedHairStyles: unlockHairId && !prev.ownedHairStyles.includes(unlockHairId)
        ? [...prev.ownedHairStyles, unlockHairId]
        : prev.ownedHairStyles,
      appearance: { ...prev.appearance, ...patch },
      stats: { ...prev.stats, salonVisits: prev.stats.salonVisits + 1 },
    }));
    notify('💄 Образ у салоні краси оновлено!', 'success');
    return true;
  };

  const saveCurrentOutfit = (name) => {
    const entry = {
      id: Date.now().toString(),
      name: name || `Образ #${state.savedOutfits.length + 1}`,
      equipped: { ...state.equipped },
      styleScore,
    };
    setState((prev) => ({
      ...prev,
      savedOutfits: [entry, ...prev.savedOutfits].slice(0, 6),
    }));
    notify(`✨ Збережено образ «${entry.name}»!`, 'success');
  };

  const loadSavedOutfit = (outfit) => {
    setState((prev) => ({ ...prev, equipped: { ...outfit.equipped } }));
    notify(`👗 Одягнено збережений образ «${outfit.name}»!`, 'info');
  };

  const runStyleBattle = (partyId, rivalIndex) => {
    const party = PARTIES.find((p) => p.id === partyId);
    if (!party) return null;
    if (state.charm < party.charmPerBattle) {
      notify(`Потрібно ${party.charmPerBattle} Чарівності 💖! Використай парфуми або зачекай.`, 'error');
      return null;
    }

    const rival = party.rivals[rivalIndex];
    const tagCount = activeTags[party.dressCodeTag] || 0;
    const dressCodeMet = tagCount >= party.dressCodeCount;
    const dressBonus = dressCodeMet ? Math.round(styleScore * 0.35) + 18 : 0;

    const pStyle = styleScore + dressBonus;
    const pWardrobe = wardrobeScore;
    const pFriends = friendsScore;

    // Slight dramatic variance (+/- 6%)
    const jitter = () => 0.96 + Math.random() * 0.08;
    const rounds = [
      { label: 'Стиль образу', player: Math.round(pStyle * jitter()), rival: rival.style, won: false },
      { label: 'Сила гардеробу', player: Math.round(pWardrobe * jitter()), rival: rival.wardrobe, won: false },
      { label: 'Подружки', player: Math.round(pFriends * jitter()), rival: rival.friends, won: false },
    ].map((r) => ({ ...r, won: r.player >= r.rival }));

    const wonRounds = rounds.filter((r) => r.won).length;
    const playerWon = wonRounds >= 2;

    let partyJustCompleted = false;
    setState((prev) => {
      const curProg = prev.partyProgress[partyId] || { wins: 0, completedCount: 0 };
      let nextWins = playerWon ? curProg.wins + 1 : curProg.wins;
      let nextCompleted = curProg.completedCount;
      let rewardCoins = playerWon ? Math.round(party.rewards.coins * 0.35) : 25;
      let rewardXp = playerWon ? Math.round(party.rewards.xp * 0.4) : 10;
      let rewardFame = playerWon ? Math.round(party.rewards.fame * 0.35) : 4;
      let rewardVip = 0;

      if (playerWon && nextWins >= 3) {
        partyJustCompleted = true;
        nextWins = 0;
        nextCompleted += 1;
        rewardCoins += party.rewards.coins;
        rewardXp += party.rewards.xp;
        rewardFame += party.rewards.fame;
        rewardVip = party.rewards.vipCard;
      }

      const nextState = applyXpGain(
        {
          ...prev,
          charm: prev.charm - party.charmPerBattle,
          coins: prev.coins + rewardCoins,
          fame: prev.fame + rewardFame,
          vipCards: prev.vipCards + rewardVip,
          partyProgress: {
            ...prev.partyProgress,
            [partyId]: { wins: nextWins, completedCount: nextCompleted },
          },
          stats: {
            ...prev.stats,
            battlesPlayed: prev.stats.battlesPlayed + 1,
            battlesWon: prev.stats.battlesWon + (playerWon ? 1 : 0),
            partiesCompleted: prev.stats.partiesCompleted + (partyJustCompleted ? 1 : 0),
          },
        },
        rewardXp
      );
      return nextState;
    });

    if (partyJustCompleted) {
      notify(`🥂 Вечірку «${party.name}» підкорено! +${party.rewards.coins} 🪙 та +${party.rewards.vipCard} VIP-карта!`, 'levelup');
    } else if (playerWon) {
      notify(`🏆 Перемога над ${rival.name} (${wonRounds}:3)!`, 'success');
    } else {
      notify(`💔 ${rival.name} виявилась сильнішою. Онови гардероб або запроси подружок!`, 'error');
    }

    return {
      rival,
      rounds,
      playerWon,
      dressCodeMet,
      dressBonus,
      partyJustCompleted,
    };
  };

  const flirtOrDate = (boyfriendId, mode = 'flirt') => {
    const bf = BOYFRIENDS.find((b) => b.id === boyfriendId);
    if (!bf) return;
    const charmCost = mode === 'date' ? 3 : 1;
    if (state.charm < charmCost) {
      notify(`Потрібно ${charmCost} Чарівності 💖!`, 'error');
      return;
    }

    const matchesFav = (activeTags[bf.favoriteTag] || 0) >= 1;
    const baseHearts = mode === 'date' ? 35 : 14;
    const heartGain = matchesFav ? Math.round(baseHearts * 1.5) : baseHearts;

    setState((prev) => {
      const cur = prev.boyfriends[boyfriendId] || { hearts: 0, level: 1, giftsClaimed: 0 };
      let hearts = cur.hearts + heartGain;
      let level = cur.level;
      let bonusCoins = mode === 'date' ? 60 : 20;
      let bonusDiamonds = 0;

      const threshold = level * 100;
      if (hearts >= threshold) {
        hearts -= threshold;
        level += 1;
        bonusCoins += bf.giftCoins;
        bonusDiamonds += bf.giftDiamonds;
        notify(`💝 ${bf.name} дарує подарунок за ${level} рівень стосунків: +${bf.giftCoins} 🪙, +${bf.giftDiamonds} 💎!`, 'levelup');
      } else {
        notify(
          `${mode === 'date' ? '🥂 Побачення' : '😘 Флірт'} з ${bf.name}: +${heartGain} ❤️${matchesFav ? ' (бонус за улюблений стиль!)' : ''}`,
          'success'
        );
      }

      return applyXpGain(
        {
          ...prev,
          charm: prev.charm - charmCost,
          coins: prev.coins + bonusCoins,
          diamonds: prev.diamonds + bonusDiamonds,
          fame: prev.fame + (mode === 'date' ? 12 : 4),
          boyfriends: {
            ...prev.boyfriends,
            [boyfriendId]: { ...cur, hearts, level },
          },
          stats: { ...prev.stats, datesDone: prev.stats.datesDone + 1 },
        },
        mode === 'date' ? 22 : 8
      );
    });
  };

  const recruitFriend = (friendId) => {
    const f = AI_FRIENDS.find((x) => x.id === friendId);
    if (!f || state.friends.includes(friendId)) return;
    if (state.level < f.unlockLevel) {
      notify(`Потрібен ${f.unlockLevel} рівень!`, 'error');
      return;
    }
    if (state.coins < f.costCoins) {
      notify(`Потрібно ${f.costCoins} монет 🪙!`, 'error');
      return;
    }
    setState((prev) =>
      applyXpGain(
        {
          ...prev,
          coins: prev.coins - f.costCoins,
          friends: [...prev.friends, friendId],
        },
        20
      )
    );
    notify(`👯‍♀️ ${f.name} тепер твоя подружка (+${f.styleBonus} у битвах стилю)!`, 'success');
  };

  const claimQuest = (questId) => {
    const q = QUESTS.find((x) => x.id === questId);
    if (!q || state.claimedQuests.includes(questId) || !q.check(state)) return;
    setState((prev) =>
      applyXpGain(
        {
          ...prev,
          coins: prev.coins + q.reward.coins,
          diamonds: prev.diamonds + q.reward.diamonds,
          claimedQuests: [...prev.claimedQuests, questId],
        },
        q.reward.xp
      )
    );
    notify(`⭐ Завдання «${q.title}» виконано! +${q.reward.coins} 🪙, +${q.reward.diamonds} 💎!`, 'success');
  };

  const exportSave = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `modnici-save-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('💾 Збереження завантажено на ПК!', 'success');
  };

  const importSave = (jsonText) => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed.coins !== 'number') throw new Error('Invalid');
      setState({
        ...DEFAULT_STATE,
        ...parsed,
        equipped: { ...DEFAULT_STATE.equipped, ...(parsed.equipped || {}) },
        appearance: { ...DEFAULT_STATE.appearance, ...(parsed.appearance || {}) },
        stats: { ...DEFAULT_STATE.stats, ...(parsed.stats || {}) },
      });
      notify('✅ Прогрес успішно завантажено!', 'success');
    } catch {
      notify('❌ Помилка: невірний файл збереження.', 'error');
    }
  };

  const resetGame = () => {
    localStorage.removeItem(SAVE_KEY);
    setState(DEFAULT_STATE);
    notify('🔄 Гру розпочато спочатку!', 'info');
  };

  return {
    state,
    toasts,
    notify,
    equippedItemsList,
    styleScore,
    wardrobeScore,
    friendsScore,
    activeTags,
    setPlayerName,
    toggleDarkMode,
    setCurrentCity,
    equipItem,
    buyItem,
    spendEnergyForRack,
    refillEnergyCoffee,
    refillCharmPerfume,
    collectSalary,
    claimDailyGift,
    updateAppearance,
    saveCurrentOutfit,
    loadSavedOutfit,
    runStyleBattle,
    flirtOrDate,
    recruitFriend,
    claimQuest,
    exportSave,
    importSave,
    resetGame,
  };
}
