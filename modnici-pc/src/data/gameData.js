// Core game catalog for "Модниці: Новий сезон" (PC Single-Player Edition)

export const TAGS = {
  GLAMOUR: 'Гламур',
  CASUAL: 'Кежуал',
  ROMANTIC: 'Романтика',
  CLUB: 'Клуб',
  ROCK: 'Рок',
  LUXURY: 'Люкс',
  BOHO: 'Бохо',
  SPORT: 'Спорт',
};

export const CATEGORIES = [
  { id: 'dress', label: 'Сукні', icon: '👗' },
  { id: 'top', label: 'Топи', icon: '👚' },
  { id: 'bottom', label: 'Низ', icon: '👖' },
  { id: 'shoes', label: 'Взуття', icon: '👠' },
  { id: 'bag', label: 'Сумки', icon: '👜' },
  { id: 'accessory', label: 'Аксесуари', icon: '💎' },
];

export const CITIES = [
  {
    id: 'ny',
    name: 'Нью-Йорк',
    subtitle: 'Столиця вуличного шику та Сохо',
    unlockLevel: 1,
    skyGradient: ['#ec3f8c', '#9c1d5e', '#4d0e2f'],
    accent: '#ff4f9e',
    emoji: '🗽',
    boutiques: [
      { id: 'soho_chic', name: 'Сохо Шик', style: 'Кежуал і Гламур', energyCost: 3, desc: 'Стильні базові речі та тренди Манхеттена.' },
      { id: 'fifth_ave', name: 'П’ята Авеню', style: 'Люкс і Вечір', energyCost: 4, desc: 'Елегантні коктейльні сукні та дизайнерські сумки.' },
    ],
  },
  {
    id: 'la',
    name: 'Лос-Анджелес',
    subtitle: 'Голлівуд, сонце і червоні доріжки',
    unlockLevel: 2,
    skyGradient: ['#ff7a59', '#d6336c', '#5b143b'],
    accent: '#ff7a59',
    emoji: '🌴',
    boutiques: [
      { id: 'sunset_blvd', name: 'Сансет Бульвар', style: 'Бохо і Спорт', energyCost: 4, desc: 'Каліфорнійський стиль, кроп-топи та окуляри.' },
      { id: 'rodeo_drive', name: 'Родео Драйв', style: 'Гламур і Люкс', energyCost: 5, desc: 'Зіркові образи для прем’єр та червоних доріжок.' },
    ],
  },
  {
    id: 'paris',
    name: 'Париж',
    subtitle: 'Висока мода та романтика Єлисейських полів',
    unlockLevel: 3,
    skyGradient: ['#d63384', '#7a1f62', '#380d36'],
    accent: '#f06595',
    emoji: '🗼',
    boutiques: [
      { id: 'atelier_rose', name: 'Ательє Роуз', style: 'Романтика', energyCost: 5, desc: 'Ніжні сукні, берети, перли та французький шарм.' },
      { id: 'maison_lumiere', name: 'Maison Lumière', style: 'Люкс і Гламур', energyCost: 6, desc: 'Колекції Haute Couture з подіумів Парижа.' },
    ],
  },
  {
    id: 'london',
    name: 'Лондон',
    subtitle: 'Бунтарський рок і королівська класика',
    unlockLevel: 5,
    skyGradient: ['#8f2d74', '#4b1a4d', '#230a2b'],
    accent: '#c24fa3',
    emoji: '🎡',
    boutiques: [
      { id: 'camden_rock', name: 'Кемден Рок', style: 'Рок і Клуб', energyCost: 5, desc: 'Шкіра, шипи, яскраві акценти та драйв.' },
      { id: 'mayfair_gold', name: 'Мейфер Ґолд', style: 'Люкс і Класика', energyCost: 6, desc: 'Аристократичні силуети та коштовні прикраси.' },
    ],
  },
  {
    id: 'tokyo',
    name: 'Токіо',
    subtitle: 'Неонова естетика та футуризм Харадзюку',
    unlockLevel: 7,
    skyGradient: ['#ff3b9a', '#6d1d7a', '#240b3b'],
    accent: '#ff4dc4',
    emoji: '🌸',
    boutiques: [
      { id: 'harajuku_pop', name: 'Харадзюку Поп', style: 'Клуб і Кежуал', energyCost: 6, desc: 'Неонові сукні, платформи та яскраві аксесуари.' },
      { id: 'ginza_silk', name: 'Гінза Шовк', style: 'Люкс і Романтика', energyCost: 7, desc: 'Витончений японський мінімалізм та шовк.' },
    ],
  },
  {
    id: 'vegas',
    name: 'Лас-Вегас',
    subtitle: 'Вогні казино, золото та VIP-вечірки',
    unlockLevel: 9,
    skyGradient: ['#e8590c', '#a61e4d', '#3b0924'],
    accent: '#fcc419',
    emoji: '🎰',
    boutiques: [
      { id: 'velvet_strip', name: 'Вельвет Стріп', style: 'Клуб і Гламур', energyCost: 7, desc: 'Сяйво паєток, золоті підбори та драматичні образи.' },
    ],
  },
  {
    id: 'aspen',
    name: 'Аспен',
    subtitle: 'Зимовий курорт для обраних',
    unlockLevel: 11,
    skyGradient: ['#4dabf7', '#7950f2', '#2b124c'],
    accent: '#74c0fc',
    emoji: '🏔️',
    boutiques: [
      { id: 'alpine_luxe', name: 'Альпійський Люкс', style: 'Люкс і Гламур', energyCost: 8, desc: 'Зимові колекції, хутряні акценти та діаманти.' },
    ],
  },
];

export const VIP_BOUTIQUE = {
  id: 'vip_vault',
  name: 'VIP Бутік «Діамант»',
  style: 'Ексклюзивний Люкс',
  energyCost: 4,
  desc: 'Ексклюзивні речі! Відкривається за VIP-карти з вечірок або алмази.',
};

// Fashion Items Catalog — every item maps to real layered SVG rendering via category + variant + color + accentColor
export const ITEMS = [
  // Starter items (owned by default)
  { id: 'top_starter_pink', name: 'Рожевий базовий топ', category: 'top', boutiqueId: 'soho_chic', price: 0, currency: 'coins', stylePoints: 12, tags: [TAGS.CASUAL], color: '#ff7eb6', accentColor: '#ffffff', variant: 'tank', starter: true },
  { id: 'bot_starter_jeans', name: 'Класичні джинси скінні', category: 'bottom', boutiqueId: 'soho_chic', price: 0, currency: 'coins', stylePoints: 14, tags: [TAGS.CASUAL], color: '#3b6cb7', accentColor: '#254a85', variant: 'jeans', starter: true },
  { id: 'shoe_starter_flats', name: 'Балетки Сохо', category: 'shoes', boutiqueId: 'soho_chic', price: 0, currency: 'coins', stylePoints: 10, tags: [TAGS.CASUAL], color: '#2b2433', accentColor: '#ff7eb6', variant: 'flats', starter: true },

  // NY - Soho Chic
  { id: 'dress_ny_cherry', name: 'Міні-сукня «Вишня»', category: 'dress', boutiqueId: 'soho_chic', price: 180, currency: 'coins', stylePoints: 32, tags: [TAGS.GLAMOUR, TAGS.CLUB], color: '#e6396b', accentColor: '#ffccd5', variant: 'mini' },
  { id: 'dress_ny_mint', name: 'Літній сарафан «Бриз»', category: 'dress', boutiqueId: 'soho_chic', price: 160, currency: 'coins', stylePoints: 28, tags: [TAGS.CASUAL, TAGS.ROMANTIC], color: '#51cf96', accentColor: '#e6fcf5', variant: 'a_line' },
  { id: 'top_ny_blazer', name: 'Кремовий блейзер Сохо', category: 'top', boutiqueId: 'soho_chic', price: 140, currency: 'coins', stylePoints: 24, tags: [TAGS.CASUAL, TAGS.GLAMOUR], color: '#f8e9d6', accentColor: '#d4a373', variant: 'jacket' },
  { id: 'bot_ny_pleated', name: 'Плісирована спідниця', category: 'bottom', boutiqueId: 'soho_chic', price: 130, currency: 'coins', stylePoints: 23, tags: [TAGS.ROMANTIC, TAGS.CASUAL], color: '#f06595', accentColor: '#ffdeeb', variant: 'skirt' },
  { id: 'shoe_ny_pumps', name: 'Човники «Манхеттен»', category: 'shoes', boutiqueId: 'soho_chic', price: 120, currency: 'coins', stylePoints: 22, tags: [TAGS.GLAMOUR], color: '#d6336c', accentColor: '#ffd6e7', variant: 'heels' },
  { id: 'bag_ny_tote', name: 'Шопер «Мегаполіс»', category: 'bag', boutiqueId: 'soho_chic', price: 110, currency: 'coins', stylePoints: 18, tags: [TAGS.CASUAL], color: '#d9487b', accentColor: '#ffd43b', variant: 'tote' },
  { id: 'acc_ny_shades', name: 'Окуляри «Зірка Сохо»', category: 'accessory', boutiqueId: 'soho_chic', price: 95, currency: 'coins', stylePoints: 16, tags: [TAGS.GLAMOUR, TAGS.CASUAL], color: '#1f1726', accentColor: '#f783ac', variant: 'sunglasses' },

  // NY - Fifth Ave
  { id: 'dress_ny_velvet', name: 'Вечірня сукня «Оксамит»', category: 'dress', boutiqueId: 'fifth_ave', price: 340, currency: 'coins', stylePoints: 52, tags: [TAGS.LUXURY, TAGS.GLAMOUR], color: '#8e1b52', accentColor: '#ffd43b', variant: 'gown' },
  { id: 'dress_ny_gold', name: 'Коктейльна «Шампань»', category: 'dress', boutiqueId: 'fifth_ave', price: 310, currency: 'coins', stylePoints: 48, tags: [TAGS.GLAMOUR, TAGS.CLUB], color: '#f5c26b', accentColor: '#fff4d6', variant: 'bodycon' },
  { id: 'shoe_ny_gold', name: 'Босоніжки «Золотий шик»', category: 'shoes', boutiqueId: 'fifth_ave', price: 220, currency: 'coins', stylePoints: 34, tags: [TAGS.LUXURY, TAGS.GLAMOUR], color: '#eab308', accentColor: '#fef08a', variant: 'heels' },
  { id: 'bag_ny_clutch', name: 'Клатч «П’ята Авеню»', category: 'bag', boutiqueId: 'fifth_ave', price: 210, currency: 'coins', stylePoints: 32, tags: [TAGS.LUXURY, TAGS.GLAMOUR], color: '#1e1624', accentColor: '#fcc419', variant: 'clutch' },
  { id: 'acc_ny_pearls', name: 'Перлове намисто', category: 'accessory', boutiqueId: 'fifth_ave', price: 240, currency: 'coins', stylePoints: 36, tags: [TAGS.LUXURY, TAGS.ROMANTIC], color: '#fff8f0', accentColor: '#f8d7da', variant: 'necklace' },

  // LA - Sunset Blvd
  { id: 'top_la_crop', name: 'Кроп-топ «Малібу»', category: 'top', boutiqueId: 'sunset_blvd', price: 210, currency: 'coins', stylePoints: 34, tags: [TAGS.SPORT, TAGS.BOHO], color: '#ff8787', accentColor: '#fff5f5', variant: 'crop' },
  { id: 'bot_la_shorts', name: 'Шорти «Пляжний захід»', category: 'bottom', boutiqueId: 'sunset_blvd', price: 195, currency: 'coins', stylePoints: 31, tags: [TAGS.CASUAL, TAGS.SPORT], color: '#4dabf7', accentColor: '#d0ebff', variant: 'shorts' },
  { id: 'dress_la_boho', name: 'Бохо-сукня «Коачелла»', category: 'dress', boutiqueId: 'sunset_blvd', price: 360, currency: 'coins', stylePoints: 56, tags: [TAGS.BOHO, TAGS.ROMANTIC], color: '#ff922b', accentColor: '#fff4e6', variant: 'a_line' },
  { id: 'shoe_la_wedges', name: 'Босоніжки «Сансет»', category: 'shoes', boutiqueId: 'sunset_blvd', price: 230, currency: 'coins', stylePoints: 35, tags: [TAGS.BOHO, TAGS.CASUAL], color: '#e8590c', accentColor: '#ffd8a8', variant: 'heels' },
  { id: 'bag_la_fringe', name: 'Сумка «Каліфорнія»', category: 'bag', boutiqueId: 'sunset_blvd', price: 220, currency: 'coins', stylePoints: 34, tags: [TAGS.BOHO], color: '#c97b4b', accentColor: '#ffe8cc', variant: 'tote' },

  // LA - Rodeo Drive
  { id: 'dress_la_redcarpet', name: 'Сукня «Оскар»', category: 'dress', boutiqueId: 'rodeo_drive', price: 520, currency: 'coins', stylePoints: 74, tags: [TAGS.GLAMOUR, TAGS.LUXURY], color: '#c92a2a', accentColor: '#ffd43b', variant: 'gown' },
  { id: 'dress_la_starlet', name: 'Срібна сукня «Старлетка»', category: 'dress', boutiqueId: 'rodeo_drive', price: 480, currency: 'coins', stylePoints: 68, tags: [TAGS.CLUB, TAGS.GLAMOUR], color: '#ced4da', accentColor: '#ffffff', variant: 'bodycon' },
  { id: 'acc_la_tiara', name: 'Діадема «Голлівуд»', category: 'accessory', boutiqueId: 'rodeo_drive', price: 8, currency: 'diamonds', stylePoints: 64, tags: [TAGS.LUXURY, TAGS.GLAMOUR], color: '#ffd43b', accentColor: '#ffffff', variant: 'tiara' },
  { id: 'shoe_la_crystal', name: 'Кришталеві підбори', category: 'shoes', boutiqueId: 'rodeo_drive', price: 340, currency: 'coins', stylePoints: 48, tags: [TAGS.GLAMOUR, TAGS.LUXURY], color: '#e9ecef', accentColor: '#74c0fc', variant: 'heels' },

  // Paris - Atelier Rose
  { id: 'dress_paris_blush', name: 'Сукня «Паризький світанок»', category: 'dress', boutiqueId: 'atelier_rose', price: 440, currency: 'coins', stylePoints: 66, tags: [TAGS.ROMANTIC, TAGS.GLAMOUR], color: '#faa2c1', accentColor: '#fff0f6', variant: 'a_line' },
  { id: 'top_paris_silk', name: 'Шовкова блуза «Монмартр»', category: 'top', boutiqueId: 'atelier_rose', price: 290, currency: 'coins', stylePoints: 44, tags: [TAGS.ROMANTIC, TAGS.LUXURY], color: '#fff0f6', accentColor: '#f06595', variant: 'blouse' },
  { id: 'bot_paris_midi', name: 'Спідниця-міді «Сен-Жермен»', category: 'bottom', boutiqueId: 'atelier_rose', price: 280, currency: 'coins', stylePoints: 42, tags: [TAGS.ROMANTIC], color: '#a61e4d', accentColor: '#fcc2d7', variant: 'skirt' },
  { id: 'acc_paris_scarf', name: 'Шовковий шарф «Шанзелізе»', category: 'accessory', boutiqueId: 'atelier_rose', price: 240, currency: 'coins', stylePoints: 38, tags: [TAGS.ROMANTIC, TAGS.CASUAL], color: '#e64980', accentColor: '#fff0f6', variant: 'scarf' },

  // Paris - Maison Lumiere
  { id: 'dress_paris_couture', name: 'Сукня «Кутюр Люм’єр»', category: 'dress', boutiqueId: 'maison_lumiere', price: 780, currency: 'coins', stylePoints: 96, tags: [TAGS.LUXURY, TAGS.ROMANTIC], color: '#4c1d95', accentColor: '#f5d0fe', variant: 'gown' },
  { id: 'bag_paris_quilt', name: 'Стьобана сумочка «Коко»', category: 'bag', boutiqueId: 'maison_lumiere', price: 460, currency: 'coins', stylePoints: 60, tags: [TAGS.LUXURY, TAGS.GLAMOUR], color: '#1a1423', accentColor: '#f59f00', variant: 'clutch' },
  { id: 'shoe_paris_rouge', name: 'Шпильки «Червона підошва»', category: 'shoes', boutiqueId: 'maison_lumiere', price: 490, currency: 'coins', stylePoints: 62, tags: [TAGS.LUXURY, TAGS.CLUB], color: '#18141e', accentColor: '#e03131', variant: 'heels' },

  // London - Camden Rock
  { id: 'top_lon_leather', name: 'Косуха «Кемден»', category: 'top', boutiqueId: 'camden_rock', price: 420, currency: 'coins', stylePoints: 64, tags: [TAGS.ROCK, TAGS.CLUB], color: '#1f1c24', accentColor: '#e64980', variant: 'jacket' },
  { id: 'bot_lon_plaid', name: 'Спідниця в клітинку «Панк»', category: 'bottom', boutiqueId: 'camden_rock', price: 360, currency: 'coins', stylePoints: 56, tags: [TAGS.ROCK, TAGS.CASUAL], color: '#a61e4d', accentColor: '#1f1c24', variant: 'skirt' },
  { id: 'dress_lon_rock', name: 'Міні-сукня «Бунтарка»', category: 'dress', boutiqueId: 'camden_rock', price: 590, currency: 'coins', stylePoints: 82, tags: [TAGS.ROCK, TAGS.CLUB], color: '#2b1d2e', accentColor: '#ff4d94', variant: 'mini' },
  { id: 'shoe_lon_boots', name: 'Ботільйони «Лондонський дощ»', category: 'shoes', boutiqueId: 'camden_rock', price: 390, currency: 'coins', stylePoints: 58, tags: [TAGS.ROCK], color: '#1c1921', accentColor: '#adb5bd', variant: 'boots' },

  // London - Mayfair Gold
  { id: 'dress_lon_emerald', name: 'Смарагдова сукня «Корона»', category: 'dress', boutiqueId: 'mayfair_gold', price: 890, currency: 'coins', stylePoints: 112, tags: [TAGS.LUXURY, TAGS.GLAMOUR], color: '#099268', accentColor: '#ffd43b', variant: 'gown' },
  { id: 'acc_lon_choker', name: 'Діамантовий чокер', category: 'accessory', boutiqueId: 'mayfair_gold', price: 10, currency: 'diamonds', stylePoints: 84, tags: [TAGS.LUXURY, TAGS.ROCK], color: '#e5dbff', accentColor: '#ffd43b', variant: 'necklace' },

  // Tokyo - Harajuku Pop
  { id: 'dress_tok_neon', name: 'Неонова сукня «Кібер-поп»', category: 'dress', boutiqueId: 'harajuku_pop', price: 960, currency: 'coins', stylePoints: 124, tags: [TAGS.CLUB, TAGS.SPORT], color: '#ff2e93', accentColor: '#3bc9db', variant: 'mini' },
  { id: 'shoe_tok_plat', name: 'Чобітки «Неон Харадзюку»', category: 'shoes', boutiqueId: 'harajuku_pop', price: 560, currency: 'coins', stylePoints: 76, tags: [TAGS.CLUB, TAGS.ROCK], color: '#ae3ec9', accentColor: '#66d9e8', variant: 'boots' },
  { id: 'bag_tok_heart', name: 'Сумочка «Кавай»', category: 'bag', boutiqueId: 'harajuku_pop', price: 510, currency: 'coins', stylePoints: 68, tags: [TAGS.CLUB, TAGS.ROMANTIC], color: '#ff87c2', accentColor: '#fff0f6', variant: 'clutch' },

  // Tokyo - Ginza Silk
  { id: 'dress_tok_sakura', name: 'Шовкова сукня «Сакура»', category: 'dress', boutiqueId: 'ginza_silk', price: 1150, currency: 'coins', stylePoints: 142, tags: [TAGS.ROMANTIC, TAGS.LUXURY], color: '#ffdeeb', accentColor: '#d6336c', variant: 'gown' },

  // Vegas - Velvet Strip
  { id: 'dress_veg_sequin', name: 'Сукня «Джекпот»', category: 'dress', boutiqueId: 'velvet_strip', price: 1450, currency: 'coins', stylePoints: 168, tags: [TAGS.CLUB, TAGS.GLAMOUR, TAGS.LUXURY], color: '#f59f00', accentColor: '#fff9db', variant: 'bodycon' },
  { id: 'shoe_veg_sparkle', name: 'Шпильки «Лас-Вегас»', category: 'shoes', boutiqueId: 'velvet_strip', price: 780, currency: 'coins', stylePoints: 96, tags: [TAGS.CLUB, TAGS.GLAMOUR], color: '#fcc419', accentColor: '#ffffff', variant: 'heels' },

  // Aspen - Alpine Luxe
  { id: 'dress_asp_ice', name: 'Кришталева сукня «Снігова королева»', category: 'dress', boutiqueId: 'alpine_luxe', price: 1850, currency: 'coins', stylePoints: 205, tags: [TAGS.LUXURY, TAGS.GLAMOUR], color: '#74c0fc', accentColor: '#ffffff', variant: 'gown' },

  // VIP Boutique (Unlocked with VIP Cards or Diamonds!)
  { id: 'dress_vip_goddess', name: 'Сукня «Богиня Олімпу»', category: 'dress', boutiqueId: 'vip_vault', price: 14, currency: 'diamonds', vipPriceCoins: 650, stylePoints: 155, tags: [TAGS.LUXURY, TAGS.GLAMOUR, TAGS.ROMANTIC], color: '#fff9f0', accentColor: '#eab308', variant: 'gown', vipOnly: true },
  { id: 'dress_vip_midnight', name: 'Сукня «Північна Зірка»', category: 'dress', boutiqueId: 'vip_vault', price: 16, currency: 'diamonds', vipPriceCoins: 750, stylePoints: 175, tags: [TAGS.LUXURY, TAGS.CLUB, TAGS.GLAMOUR], color: '#1d1145', accentColor: '#66d9e8', variant: 'gown', vipOnly: true },
  { id: 'acc_vip_crown', name: 'Корона «Королева Модниць»', category: 'accessory', boutiqueId: 'vip_vault', price: 12, currency: 'diamonds', vipPriceCoins: 500, stylePoints: 120, tags: [TAGS.LUXURY, TAGS.GLAMOUR], color: '#ffd43b', accentColor: '#ff6b9d', variant: 'tiara', vipOnly: true },
  { id: 'bag_vip_diamond', name: 'Діамантовий клатч VIP', category: 'bag', boutiqueId: 'vip_vault', price: 10, currency: 'diamonds', vipPriceCoins: 420, stylePoints: 98, tags: [TAGS.LUXURY, TAGS.CLUB], color: '#e5dbff', accentColor: '#ffd43b', variant: 'clutch', vipOnly: true },
];

export const SALON_OPTIONS = {
  skinTones: [
    { id: 'porcelain', name: 'Порцеляновий', hex: '#fde2d2', shadow: '#efc0a7' },
    { id: 'peach', name: 'Персиковий', hex: '#f6c8a8', shadow: '#de9f79' },
    { id: 'golden', name: 'Золотиста засмага', hex: '#e2a67a', shadow: '#c28154' },
    { id: 'caramel', name: 'Карамель', hex: '#b8764b', shadow: '#91542f' },
    { id: 'espresso', name: 'Шоколад', hex: '#7a4930', shadow: '#57301d' },
  ],
  hairStyles: [
    { id: 'waves', name: 'Голлівудські хвилі', price: 0, currency: 'coins' },
    { id: 'sleek', name: 'Шовкове пряме', price: 0, currency: 'coins' },
    { id: 'bob', name: 'Паризьке каре', price: 120, currency: 'coins' },
    { id: 'bun', name: 'Високий пучок', price: 180, currency: 'coins' },
    { id: 'ponytail', name: 'Гламурний хвіст', price: 240, currency: 'coins' },
    { id: 'curls', name: 'Розкішні локони', price: 5, currency: 'diamonds' },
  ],
  hairColors: [
    { id: 'blonde', name: 'Медовий блонд', hex: '#f1c27d', shadow: '#c79248' },
    { id: 'chestnut', name: 'Каштан', hex: '#6f3e26', shadow: '#4a2615' },
    { id: 'raven', name: 'Воронове крило', hex: '#1e1926', shadow: '#0d0a12' },
    { id: 'auburn', name: 'Мідно-рудий', hex: '#b84228', shadow: '#802815' },
    { id: 'platinum', name: 'Платина', hex: '#ece7f2', shadow: '#c4bbd1' },
    { id: 'rose', name: 'Рожеве золото', hex: '#f472b6', shadow: '#be185d' },
  ],
  eyeColors: [
    { id: 'blue', name: 'Сапфір', hex: '#3b82f6' },
    { id: 'green', name: 'Смарагд', hex: '#10b981' },
    { id: 'hazel', name: 'Горіх', hex: '#92542b' },
    { id: 'violet', name: 'Аметист', hex: '#9333ea' },
    { id: 'dark', name: 'Онікс', hex: '#27202e' },
  ],
  lipColors: [
    { id: 'rose', name: 'Ніжна троянда', hex: '#ec4899' },
    { id: 'ruby', name: 'Рубін', hex: '#dc2626' },
    { id: 'nude', name: 'Нюд', hex: '#d98a7c' },
    { id: 'berry', name: 'Ягода', hex: '#9d174d' },
    { id: 'coral', name: 'Корал', hex: '#f97316' },
  ],
  eyeshadowColors: [
    { id: 'pink', name: 'Рожевий шимер', hex: '#f9a8d4' },
    { id: 'gold', name: 'Золотий пил', hex: '#fcd34d' },
    { id: 'smoky', name: 'Смокі айз', hex: '#64748b' },
    { id: 'plum', name: 'Слива', hex: '#a855f7' },
    { id: 'natural', name: 'Натуральний', hex: '#e7c6b3' },
  ],
};

export const PARTIES = [
  {
    id: 'soho_rooftop',
    name: 'Вечірка на даху Сохо',
    cityId: 'ny',
    unlockLevel: 1,
    dressCodeTag: TAGS.GLAMOUR,
    dressCodeCount: 1,
    charmPerBattle: 2,
    rewards: { coins: 220, xp: 45, fame: 30, vipCard: 1 },
    desc: 'Ідеальний старт у Нью-Йорку! Покажи свій стиль на даху з видом на Манхеттен.',
    rivals: [
      { name: 'Хлоя', title: 'Блогерка Сохо', style: 28, wardrobe: 45, friends: 15, dressColor: '#f06595', hairColor: '#f1c27d' },
      { name: 'Медісон', title: 'Стилістка', style: 42, wardrobe: 65, friends: 20, dressColor: '#845ef7', hairColor: '#1e1926' },
      { name: 'Блер', title: 'Королева даху', style: 58, wardrobe: 90, friends: 28, dressColor: '#d6336c', hairColor: '#6f3e26' },
    ],
  },
  {
    id: 'la_pool_party',
    name: 'Вечірка біля басейну в Малібу',
    cityId: 'la',
    unlockLevel: 2,
    dressCodeTag: TAGS.BOHO,
    dressCodeCount: 1,
    charmPerBattle: 2,
    rewards: { coins: 340, xp: 70, fame: 55, vipCard: 1 },
    desc: 'Сонце, пальми та каліфорнійський шик. Одягни щось у стилі Бохо!',
    rivals: [
      { name: 'Сієнна', title: 'Модель LA', style: 55, wardrobe: 110, friends: 30, dressColor: '#ff922b', hairColor: '#f1c27d' },
      { name: 'Аріана', title: 'Інфлюенсерка', style: 75, wardrobe: 145, friends: 40, dressColor: '#ff6b6b', hairColor: '#6f3e26' },
      { name: 'Скарлетт', title: 'Зірка пляжу', style: 95, wardrobe: 180, friends: 50, dressColor: '#c92a2a', hairColor: '#b84228' },
    ],
  },
  {
    id: 'paris_cocktail',
    name: 'Романтичний коктейль у Парижі',
    cityId: 'paris',
    unlockLevel: 3,
    dressCodeTag: TAGS.ROMANTIC,
    dressCodeCount: 2,
    charmPerBattle: 3,
    rewards: { coins: 520, xp: 110, fame: 90, vipCard: 1 },
    desc: 'Закритий показ у центрі Парижа. Дрес-код: 2+ речі з тегом Романтика.',
    rivals: [
      { name: 'Каміль', title: 'Редакторка Vogue', style: 95, wardrobe: 210, friends: 55, dressColor: '#faa2c1', hairColor: '#6f3e26' },
      { name: 'Амелі', title: 'Муза кутюр’є', style: 120, wardrobe: 260, friends: 70, dressColor: '#a61e4d', hairColor: '#1e1926' },
      { name: 'Селін', title: 'Ікона Парижа', style: 150, wardrobe: 320, friends: 85, dressColor: '#4c1d95', hairColor: '#ece7f2' },
    ],
  },
  {
    id: 'london_rock_night',
    name: 'Рок-афтерпаті в Лондоні',
    cityId: 'london',
    unlockLevel: 5,
    dressCodeTag: TAGS.ROCK,
    dressCodeCount: 2,
    charmPerBattle: 3,
    rewards: { coins: 760, xp: 160, fame: 140, vipCard: 1 },
    desc: 'Гучна ніч у Кемдені! Покажи характер у стилі Рок.',
    rivals: [
      { name: 'Рубі', title: 'Гітаристка', style: 140, wardrobe: 350, friends: 90, dressColor: '#2b1d2e', hairColor: '#f472b6' },
      { name: 'Вікторія', title: 'Дизайнерка', style: 175, wardrobe: 420, friends: 110, dressColor: '#099268', hairColor: '#1e1926' },
      { name: 'Шарлотта', title: 'Рок-діва', style: 215, wardrobe: 510, friends: 130, dressColor: '#a61e4d', hairColor: '#ece7f2' },
    ],
  },
  {
    id: 'tokyo_neon_gala',
    name: 'Неонова гала в Токіо',
    cityId: 'tokyo',
    unlockLevel: 7,
    dressCodeTag: TAGS.CLUB,
    dressCodeCount: 2,
    charmPerBattle: 4,
    rewards: { coins: 1100, xp: 240, fame: 210, vipCard: 1 },
    desc: 'Вогні Сібуї та клубна енергія! Вражай неоновим образом.',
    rivals: [
      { name: 'Юкі', title: 'Ідол Токіо', style: 210, wardrobe: 560, friends: 140, dressColor: '#ff2e93', hairColor: '#f472b6' },
      { name: 'Мей', title: 'Трендсетерка', style: 255, wardrobe: 680, friends: 165, dressColor: '#ae3ec9', hairColor: '#1e1926' },
      { name: 'Акіра', title: 'Королева Сібуї', style: 300, wardrobe: 820, friends: 195, dressColor: '#3bc9db', hairColor: '#ece7f2' },
    ],
  },
  {
    id: 'vegas_vip_ball',
    name: 'Золотий VIP-бал у Вегасі',
    cityId: 'vegas',
    unlockLevel: 9,
    dressCodeTag: TAGS.LUXURY,
    dressCodeCount: 2,
    charmPerBattle: 4,
    rewards: { coins: 1650, xp: 360, fame: 320, vipCard: 2 },
    desc: 'Найрозкішніша подія сезону! Тільки Люкс та діаманти.',
    rivals: [
      { name: 'Діана', title: 'Світська левиця', style: 290, wardrobe: 880, friends: 210, dressColor: '#f59f00', hairColor: '#f1c27d' },
      { name: 'Вероніка', title: 'Топ-модель', style: 345, wardrobe: 1050, friends: 245, dressColor: '#1d1145', hairColor: '#1e1926' },
      { name: 'Міранда', title: 'Легенда моди', style: 410, wardrobe: 1280, friends: 280, dressColor: '#74c0fc', hairColor: '#ece7f2' },
    ],
  },
];

export const BOYFRIENDS = [
  {
    id: 'alex_ny',
    name: 'Алекс',
    role: 'Модний фотограф',
    cityId: 'ny',
    favoriteTag: TAGS.GLAMOUR,
    avatarBg: '#ff6b9d',
    emoji: '📸',
    bio: 'Знімає обкладинки для журналів у Сохо та обожнює сміливий гламур.',
    giftCoins: 180,
    giftDiamonds: 1,
  },
  {
    id: 'kai_la',
    name: 'Кай',
    role: 'Актор Голлівуду',
    cityId: 'la',
    favoriteTag: TAGS.BOHO,
    avatarBg: '#ff922b',
    emoji: '🎬',
    bio: 'Зірка романтичних фільмів. Любить прогулянки пляжем Малібу.',
    giftCoins: 280,
    giftDiamonds: 2,
  },
  {
    id: 'louis_paris',
    name: 'Луї',
    role: 'Паризький дизайнер',
    cityId: 'paris',
    favoriteTag: TAGS.ROMANTIC,
    avatarBg: '#d63384',
    emoji: '🎨',
    bio: 'Власник модного дому в Парижі. Цінує витонченість і романтику.',
    giftCoins: 420,
    giftDiamonds: 2,
  },
  {
    id: 'liam_london',
    name: 'Ліам',
    role: 'Фронтмен рок-гурту',
    cityId: 'london',
    favoriteTag: TAGS.ROCK,
    avatarBg: '#7950f2',
    emoji: '🎸',
    bio: 'Збирає стадіони в Лондоні й мріє присвятити тобі пісню.',
    giftCoins: 560,
    giftDiamonds: 3,
  },
  {
    id: 'ren_tokyo',
    name: 'Рен',
    role: 'Топ-діджей Токіо',
    cityId: 'tokyo',
    favoriteTag: TAGS.CLUB,
    avatarBg: '#e64980',
    emoji: '🎧',
    bio: 'Король нічних клубів Сібуї. Завжди знає, де найкраща вечірка.',
    giftCoins: 720,
    giftDiamonds: 3,
  },
  {
    id: 'marcus_vegas',
    name: 'Маркус',
    role: 'Власник готелю у Вегасі',
    cityId: 'vegas',
    favoriteTag: TAGS.LUXURY,
    avatarBg: '#eab308',
    emoji: '🥂',
    bio: 'Дарує діаманти, приватні джети та VIP-запрошення на бали.',
    giftCoins: 1000,
    giftDiamonds: 5,
  },
];

export const AI_FRIENDS = [
  { id: 'f_alina', name: 'Аліна', city: 'Нью-Йорк', styleBonus: 18, costCoins: 100, unlockLevel: 1, color: '#ff7eb6' },
  { id: 'f_sofia', name: 'Софія', city: 'Нью-Йорк', styleBonus: 26, costCoins: 220, unlockLevel: 1, color: '#a855f7' },
  { id: 'f_kira', name: 'Кіра', city: 'Лос-Анджелес', styleBonus: 38, costCoins: 380, unlockLevel: 2, color: '#fb923c' },
  { id: 'f_elena', name: 'Єва', city: 'Париж', styleBonus: 54, costCoins: 550, unlockLevel: 3, color: '#f43f5e' },
  { id: 'f_chloe', name: 'Марго', city: 'Лондон', styleBonus: 72, costCoins: 820, unlockLevel: 5, color: '#10b981' },
  { id: 'f_hana', name: 'Хана', city: 'Токіо', styleBonus: 95, costCoins: 1200, unlockLevel: 7, color: '#ec4899' },
  { id: 'f_victoria', name: 'Вікторія', city: 'Лас-Вегас', styleBonus: 125, costCoins: 1800, unlockLevel: 9, color: '#eab308' },
];

export const QUESTS = [
  {
    id: 'q1_search',
    title: 'Перший шопінг у Нью-Йорку',
    desc: 'Зайди в бутік «Сохо Шик» та оглянь стійку з одягом.',
    check: (s) => s.stats.racksSearched >= 1,
    reward: { coins: 150, xp: 25, diamonds: 1 },
  },
  {
    id: 'q2_buy',
    title: 'Перша покупка',
    desc: 'Купи будь-яку нову річ у бутіку (наприклад, сукню або туфлі з тегом Гламур).',
    check: (s) => s.ownedItems.length >= 4,
    reward: { coins: 200, xp: 35, diamonds: 1 },
  },
  {
    id: 'q3_salon',
    title: 'Оновлення в салоні краси',
    desc: 'Завітай у Салон краси та зміни зачіску або макіяж.',
    check: (s) => s.stats.salonVisits >= 1,
    reward: { coins: 180, xp: 30, diamonds: 1 },
  },
  {
    id: 'q4_battle',
    title: 'Дебют на вечірці',
    desc: 'Виграй свою першу Битву стилю на вечірці та відкрий розділ Побачення!',
    check: (s) => s.stats.battlesWon >= 1,
    reward: { coins: 260, xp: 50, diamonds: 2 },
  },
  {
    id: 'q5_party_win',
    title: 'Королева даху Сохо',
    desc: 'Повністю пройди вечірку (3 перемоги поспіль) та отримай VIP-карту.',
    check: (s) => s.stats.partiesCompleted >= 1,
    reward: { coins: 350, xp: 65, diamonds: 2 },
  },
  {
    id: 'q6_date',
    title: 'Перше побачення',
    desc: 'Пофліртуй або сходи на побачення з хлопцем у розділі «Побачення».',
    check: (s) => s.stats.datesDone >= 1,
    reward: { coins: 300, xp: 60, diamonds: 2 },
  },
  {
    id: 'q7_friend',
    title: 'Команда подружок',
    desc: 'Запроси хоча б одну подружку в команду, щоб посилити свій рейтинг у битвах.',
    check: (s) => s.friends.length >= 1,
    reward: { coins: 280, xp: 55, diamonds: 1 },
  },
  {
    id: 'q8_wardrobe10',
    title: 'Справжня модниця',
    desc: 'Збери колекцію з 10 речей у своєму гардеробі.',
    check: (s) => s.ownedItems.length >= 10,
    reward: { coins: 500, xp: 100, diamonds: 3 },
  },
  {
    id: 'q9_paris',
    title: 'Подорож до Парижа',
    desc: 'Досягни 3-го рівня та відкрий бутіки столиці моди — Парижа.',
    check: (s) => s.level >= 3,
    reward: { coins: 600, xp: 120, diamonds: 4 },
  },
  {
    id: 'q10_vip',
    title: 'VIP-статус',
    desc: 'Придбай будь-яку ексклюзивну річ у VIP Бутіку «Діамант».',
    check: (s) => s.ownedItems.some((id) => ITEMS.find((i) => i.id === id)?.vipOnly),
    reward: { coins: 850, xp: 180, diamonds: 5 },
  },
];

export const LEADERBOARD_NPCS = [
  { name: 'Міранда П.', city: 'Аспен', fame: 2400, level: 14 },
  { name: 'Селін Л.', city: 'Париж', fame: 1850, level: 12 },
  { name: 'Акіра Т.', city: 'Токіо', fame: 1420, level: 10 },
  { name: 'Вероніка В.', city: 'Лас-Вегас', fame: 1080, level: 9 },
  { name: 'Шарлотта К.', city: 'Лондон', fame: 790, level: 7 },
  { name: 'Скарлетт Р.', city: 'Лос-Анджелес', fame: 540, level: 5 },
  { name: 'Блер У.', city: 'Нью-Йорк', fame: 340, level: 4 },
  { name: 'Амелі Д.', city: 'Париж', fame: 210, level: 3 },
  { name: 'Медісон С.', city: 'Нью-Йорк', fame: 120, level: 2 },
  { name: 'Хлоя М.', city: 'Нью-Йорк', fame: 45, level: 1 },
];

export function xpForLevel(level) {
  return Math.floor(80 * Math.pow(1.38, level - 1));
}

export function salaryForLevel(level) {
  return 120 + level * 55;
}
