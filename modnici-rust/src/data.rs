use eframe::egui::Color32;

#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash)]
pub enum Category {
    Dress,
    Top,
    Bottom,
    Shoes,
    Bag,
    Accessory,
}

impl Category {
    pub const ALL: [Category; 6] = [
        Category::Dress,
        Category::Top,
        Category::Bottom,
        Category::Shoes,
        Category::Bag,
        Category::Accessory,
    ];

    pub fn label(self) -> &'static str {
        match self {
            Category::Dress => "Сукні",
            Category::Top => "Топи",
            Category::Bottom => "Низ",
            Category::Shoes => "Взуття",
            Category::Bag => "Сумки",
            Category::Accessory => "Аксесуари",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Currency {
    Coins,
    Diamonds,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ItemVariant {
    Tank,
    Jacket,
    Crop,
    Blouse,
    Jeans,
    Skirt,
    Shorts,
    MiniDress,
    ALineDress,
    BodyconDress,
    Gown,
    Flats,
    Heels,
    Boots,
    Tote,
    Clutch,
    Sunglasses,
    Necklace,
    Tiara,
    Scarf,
}

pub struct FashionItem {
    pub id: &'static str,
    pub name: &'static str,
    pub category: Category,
    pub boutique_id: &'static str,
    pub price: u32,
    pub currency: Currency,
    pub vip_price_coins: u32,
    pub vip_only: bool,
    pub style_points: u32,
    pub tags: &'static [&'static str],
    pub color: [u8; 3],
    pub accent: [u8; 3],
    pub variant: ItemVariant,
}

impl FashionItem {
    pub fn color32(&self) -> Color32 {
        Color32::from_rgb(self.color[0], self.color[1], self.color[2])
    }
    pub fn accent32(&self) -> Color32 {
        Color32::from_rgb(self.accent[0], self.accent[1], self.accent[2])
    }
}

pub struct Boutique {
    pub id: &'static str,
    pub name: &'static str,
    pub style: &'static str,
    pub energy_cost: u32,
    pub desc: &'static str,
}

pub struct City {
    pub id: &'static str,
    pub name: &'static str,
    pub subtitle: &'static str,
    pub unlock_level: u32,
    pub sky_top: [u8; 3],
    pub sky_bottom: [u8; 3],
    pub boutiques: &'static [Boutique],
}

pub struct Rival {
    pub name: &'static str,
    pub title: &'static str,
    pub style: u32,
    pub wardrobe: u32,
    pub friends: u32,
}

pub struct Party {
    pub id: &'static str,
    pub name: &'static str,
    pub city_id: &'static str,
    pub unlock_level: u32,
    pub dress_code_tag: &'static str,
    pub dress_code_count: u32,
    pub charm_cost: u32,
    pub reward_coins: u32,
    pub reward_xp: u32,
    pub reward_fame: u32,
    pub reward_vip: u32,
    pub desc: &'static str,
    pub rivals: &'static [Rival],
}

pub struct Boyfriend {
    pub id: &'static str,
    pub name: &'static str,
    pub role: &'static str,
    pub city_id: &'static str,
    pub favorite_tag: &'static str,
    pub bio: &'static str,
    pub gift_coins: u32,
    pub gift_diamonds: u32,
    pub color: [u8; 3],
}

pub struct AiFriend {
    pub id: &'static str,
    pub name: &'static str,
    pub city: &'static str,
    pub style_bonus: u32,
    pub cost_coins: u32,
    pub unlock_level: u32,
    pub color: [u8; 3],
}

pub struct NamedColor {
    pub id: &'static str,
    pub name: &'static str,
    pub rgb: [u8; 3],
    pub shadow: [u8; 3],
}

pub struct HairStyleDef {
    pub id: &'static str,
    pub name: &'static str,
    pub price: u32,
    pub currency: Currency,
}

pub const ALL_TAGS: &[&str] = &[
    "Гламур",
    "Кежуал",
    "Романтика",
    "Клуб",
    "Рок",
    "Люкс",
    "Бохо",
    "Спорт",
];

pub const VIP_BOUTIQUE: Boutique = Boutique {
    id: "vip_vault",
    name: "VIP Бутік «Діамант»",
    style: "Ексклюзивний Люкс",
    energy_cost: 4,
    desc: "Ексклюзивні речі за VIP-карти з вечірок або алмази!",
};

pub const CITIES: &[City] = &[
    City {
        id: "ny",
        name: "Нью-Йорк",
        subtitle: "Столиця вуличного шику та Сохо",
        unlock_level: 1,
        sky_top: [236, 63, 140],
        sky_bottom: [77, 14, 47],
        boutiques: &[
            Boutique { id: "soho_chic", name: "Сохо Шик", style: "Кежуал і Гламур", energy_cost: 3, desc: "Стильні базові речі та тренди Манхеттена." },
            Boutique { id: "fifth_ave", name: "П’ята Авеню", style: "Люкс і Вечір", energy_cost: 4, desc: "Коктейльні сукні та дизайнерські сумки." },
        ],
    },
    City {
        id: "la",
        name: "Лос-Анджелес",
        subtitle: "Голлівуд, сонце і червоні доріжки",
        unlock_level: 2,
        sky_top: [255, 122, 89],
        sky_bottom: [91, 20, 59],
        boutiques: &[
            Boutique { id: "sunset_blvd", name: "Сансет Бульвар", style: "Бохо і Спорт", energy_cost: 4, desc: "Каліфорнійський стиль, кроп-топи та окуляри." },
            Boutique { id: "rodeo_drive", name: "Родео Драйв", style: "Гламур і Люкс", energy_cost: 5, desc: "Зіркові образи для червоних доріжок." },
        ],
    },
    City {
        id: "paris",
        name: "Париж",
        subtitle: "Висока мода та романтика Єлисейських полів",
        unlock_level: 3,
        sky_top: [214, 51, 132],
        sky_bottom: [56, 13, 54],
        boutiques: &[
            Boutique { id: "atelier_rose", name: "Ательє Роуз", style: "Романтика", energy_cost: 5, desc: "Ніжні сукні, перли та французький шарм." },
            Boutique { id: "maison_lumiere", name: "Maison Lumière", style: "Люкс і Гламур", energy_cost: 6, desc: "Колекції Haute Couture з подіумів Парижа." },
        ],
    },
    City {
        id: "london",
        name: "Лондон",
        subtitle: "Бунтарський рок і королівська класика",
        unlock_level: 5,
        sky_top: [143, 45, 116],
        sky_bottom: [35, 10, 43],
        boutiques: &[
            Boutique { id: "camden_rock", name: "Кемден Рок", style: "Рок і Клуб", energy_cost: 5, desc: "Шкіра, яскраві акценти та драйв." },
            Boutique { id: "mayfair_gold", name: "Мейфер Ґолд", style: "Люкс і Класика", energy_cost: 6, desc: "Аристократичні силуети та прикраси." },
        ],
    },
    City {
        id: "tokyo",
        name: "Токіо",
        subtitle: "Неонова естетика Харадзюку",
        unlock_level: 7,
        sky_top: [255, 59, 154],
        sky_bottom: [36, 11, 59],
        boutiques: &[
            Boutique { id: "harajuku_pop", name: "Харадзюку Поп", style: "Клуб і Кежуал", energy_cost: 6, desc: "Неонові сукні та платформи." },
            Boutique { id: "ginza_silk", name: "Гінза Шовк", style: "Люкс і Романтика", energy_cost: 7, desc: "Японський мінімалізм та шовк." },
        ],
    },
    City {
        id: "vegas",
        name: "Лас-Вегас",
        subtitle: "Вогні, золото та VIP-вечірки",
        unlock_level: 9,
        sky_top: [232, 89, 12],
        sky_bottom: [59, 9, 36],
        boutiques: &[
            Boutique { id: "velvet_strip", name: "Вельвет Стріп", style: "Клуб і Гламур", energy_cost: 7, desc: "Сяйво паєток і золоті підбори." },
        ],
    },
    City {
        id: "aspen",
        name: "Аспен",
        subtitle: "Зимовий курорт для обраних",
        unlock_level: 11,
        sky_top: [77, 171, 247],
        sky_bottom: [43, 18, 76],
        boutiques: &[
            Boutique { id: "alpine_luxe", name: "Альпійський Люкс", style: "Люкс і Гламур", energy_cost: 8, desc: "Зимові колекції та діаманти." },
        ],
    },
];

pub const ITEMS: &[FashionItem] = &[
    // Starter
    FashionItem { id: "top_starter_pink", name: "Рожевий базовий топ", category: Category::Top, boutique_id: "soho_chic", price: 0, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 12, tags: &["Кежуал"], color: [255, 126, 182], accent: [255, 255, 255], variant: ItemVariant::Tank },
    FashionItem { id: "bot_starter_jeans", name: "Класичні джинси скінні", category: Category::Bottom, boutique_id: "soho_chic", price: 0, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 14, tags: &["Кежуал"], color: [59, 108, 183], accent: [37, 74, 133], variant: ItemVariant::Jeans },
    FashionItem { id: "shoe_starter_flats", name: "Балетки Сохо", category: Category::Shoes, boutique_id: "soho_chic", price: 0, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 10, tags: &["Кежуал"], color: [43, 36, 51], accent: [255, 126, 182], variant: ItemVariant::Flats },

    // NY - Soho Chic
    FashionItem { id: "dress_ny_cherry", name: "Міні-сукня «Вишня»", category: Category::Dress, boutique_id: "soho_chic", price: 180, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 32, tags: &["Гламур", "Клуб"], color: [230, 57, 107], accent: [255, 204, 213], variant: ItemVariant::MiniDress },
    FashionItem { id: "dress_ny_mint", name: "Літній сарафан «Бриз»", category: Category::Dress, boutique_id: "soho_chic", price: 160, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 28, tags: &["Кежуал", "Романтика"], color: [81, 207, 150], accent: [230, 252, 245], variant: ItemVariant::ALineDress },
    FashionItem { id: "top_ny_blazer", name: "Кремовий блейзер Сохо", category: Category::Top, boutique_id: "soho_chic", price: 140, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 24, tags: &["Кежуал", "Гламур"], color: [248, 233, 214], accent: [212, 163, 115], variant: ItemVariant::Jacket },
    FashionItem { id: "bot_ny_pleated", name: "Плісирована спідниця", category: Category::Bottom, boutique_id: "soho_chic", price: 130, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 23, tags: &["Романтика", "Кежуал"], color: [240, 101, 149], accent: [255, 222, 235], variant: ItemVariant::Skirt },
    FashionItem { id: "shoe_ny_pumps", name: "Човники «Манхеттен»", category: Category::Shoes, boutique_id: "soho_chic", price: 120, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 22, tags: &["Гламур"], color: [214, 51, 108], accent: [255, 214, 231], variant: ItemVariant::Heels },
    FashionItem { id: "bag_ny_tote", name: "Шопер «Мегаполіс»", category: Category::Bag, boutique_id: "soho_chic", price: 110, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 18, tags: &["Кежуал"], color: [217, 72, 123], accent: [255, 212, 59], variant: ItemVariant::Tote },
    FashionItem { id: "acc_ny_shades", name: "Окуляри «Зірка Сохо»", category: Category::Accessory, boutique_id: "soho_chic", price: 95, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 16, tags: &["Гламур", "Кежуал"], color: [31, 23, 38], accent: [247, 131, 172], variant: ItemVariant::Sunglasses },

    // NY - Fifth Ave
    FashionItem { id: "dress_ny_velvet", name: "Вечірня сукня «Оксамит»", category: Category::Dress, boutique_id: "fifth_ave", price: 340, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 52, tags: &["Люкс", "Гламур"], color: [142, 27, 82], accent: [255, 212, 59], variant: ItemVariant::Gown },
    FashionItem { id: "dress_ny_gold", name: "Коктейльна «Шампань»", category: Category::Dress, boutique_id: "fifth_ave", price: 310, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 48, tags: &["Гламур", "Клуб"], color: [245, 194, 107], accent: [255, 244, 214], variant: ItemVariant::BodyconDress },
    FashionItem { id: "shoe_ny_gold", name: "Босоніжки «Золотий шик»", category: Category::Shoes, boutique_id: "fifth_ave", price: 220, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 34, tags: &["Люкс", "Гламур"], color: [234, 179, 8], accent: [254, 240, 138], variant: ItemVariant::Heels },
    FashionItem { id: "bag_ny_clutch", name: "Клатч «П’ята Авеню»", category: Category::Bag, boutique_id: "fifth_ave", price: 210, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 32, tags: &["Люкс", "Гламур"], color: [30, 22, 36], accent: [252, 196, 25], variant: ItemVariant::Clutch },
    FashionItem { id: "acc_ny_pearls", name: "Перлове намисто", category: Category::Accessory, boutique_id: "fifth_ave", price: 240, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 36, tags: &["Люкс", "Романтика"], color: [255, 248, 240], accent: [248, 215, 218], variant: ItemVariant::Necklace },

    // LA
    FashionItem { id: "top_la_crop", name: "Кроп-топ «Малібу»", category: Category::Top, boutique_id: "sunset_blvd", price: 210, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 34, tags: &["Спорт", "Бохо"], color: [255, 135, 135], accent: [255, 245, 245], variant: ItemVariant::Crop },
    FashionItem { id: "bot_la_shorts", name: "Шорти «Пляжний захід»", category: Category::Bottom, boutique_id: "sunset_blvd", price: 195, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 31, tags: &["Кежуал", "Спорт"], color: [77, 171, 247], accent: [208, 235, 255], variant: ItemVariant::Shorts },
    FashionItem { id: "dress_la_boho", name: "Бохо-сукня «Коачелла»", category: Category::Dress, boutique_id: "sunset_blvd", price: 360, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 56, tags: &["Бохо", "Романтика"], color: [255, 146, 43], accent: [255, 244, 230], variant: ItemVariant::ALineDress },
    FashionItem { id: "dress_la_redcarpet", name: "Сукня «Оскар»", category: Category::Dress, boutique_id: "rodeo_drive", price: 520, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 74, tags: &["Гламур", "Люкс"], color: [201, 42, 42], accent: [255, 212, 59], variant: ItemVariant::Gown },
    FashionItem { id: "acc_la_tiara", name: "Діадема «Голлівуд»", category: Category::Accessory, boutique_id: "rodeo_drive", price: 8, currency: Currency::Diamonds, vip_price_coins: 0, vip_only: false, style_points: 64, tags: &["Люкс", "Гламур"], color: [255, 212, 59], accent: [255, 255, 255], variant: ItemVariant::Tiara },

    // Paris
    FashionItem { id: "dress_paris_blush", name: "Сукня «Паризький світанок»", category: Category::Dress, boutique_id: "atelier_rose", price: 440, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 66, tags: &["Романтика", "Гламур"], color: [250, 162, 193], accent: [255, 240, 246], variant: ItemVariant::ALineDress },
    FashionItem { id: "top_paris_silk", name: "Шовкова блуза «Монмартр»", category: Category::Top, boutique_id: "atelier_rose", price: 290, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 44, tags: &["Романтика", "Люкс"], color: [255, 240, 246], accent: [240, 101, 149], variant: ItemVariant::Blouse },
    FashionItem { id: "acc_paris_scarf", name: "Шовковий шарф «Шанзелізе»", category: Category::Accessory, boutique_id: "atelier_rose", price: 240, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 38, tags: &["Романтика", "Кежуал"], color: [230, 73, 128], accent: [255, 240, 246], variant: ItemVariant::Scarf },
    FashionItem { id: "dress_paris_couture", name: "Сукня «Кутюр Люм’єр»", category: Category::Dress, boutique_id: "maison_lumiere", price: 780, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 96, tags: &["Люкс", "Романтика"], color: [76, 29, 149], accent: [245, 208, 254], variant: ItemVariant::Gown },
    FashionItem { id: "shoe_paris_rouge", name: "Шпильки «Червона підошва»", category: Category::Shoes, boutique_id: "maison_lumiere", price: 490, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 62, tags: &["Люкс", "Клуб"], color: [24, 20, 30], accent: [224, 49, 49], variant: ItemVariant::Heels },

    // London
    FashionItem { id: "top_lon_leather", name: "Косуха «Кемден»", category: Category::Top, boutique_id: "camden_rock", price: 420, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 64, tags: &["Рок", "Клуб"], color: [31, 28, 36], accent: [230, 73, 128], variant: ItemVariant::Jacket },
    FashionItem { id: "dress_lon_rock", name: "Міні-сукня «Бунтарка»", category: Category::Dress, boutique_id: "camden_rock", price: 590, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 82, tags: &["Рок", "Клуб"], color: [43, 29, 46], accent: [255, 77, 148], variant: ItemVariant::MiniDress },
    FashionItem { id: "shoe_lon_boots", name: "Ботільйони «Лондон»", category: Category::Shoes, boutique_id: "camden_rock", price: 390, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 58, tags: &["Рок"], color: [28, 25, 33], accent: [173, 181, 189], variant: ItemVariant::Boots },
    FashionItem { id: "dress_lon_emerald", name: "Смарагдова сукня «Корона»", category: Category::Dress, boutique_id: "mayfair_gold", price: 890, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 112, tags: &["Люкс", "Гламур"], color: [9, 146, 104], accent: [255, 212, 59], variant: ItemVariant::Gown },

    // Tokyo / Vegas / Aspen
    FashionItem { id: "dress_tok_neon", name: "Неонова сукня «Кібер-поп»", category: Category::Dress, boutique_id: "harajuku_pop", price: 960, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 124, tags: &["Клуб", "Спорт"], color: [255, 46, 147], accent: [59, 201, 219], variant: ItemVariant::MiniDress },
    FashionItem { id: "dress_tok_sakura", name: "Шовкова сукня «Сакура»", category: Category::Dress, boutique_id: "ginza_silk", price: 1150, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 142, tags: &["Романтика", "Люкс"], color: [255, 222, 235], accent: [214, 51, 108], variant: ItemVariant::Gown },
    FashionItem { id: "dress_veg_sequin", name: "Сукня «Джекпот»", category: Category::Dress, boutique_id: "velvet_strip", price: 1450, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 168, tags: &["Клуб", "Гламур", "Люкс"], color: [245, 159, 0], accent: [255, 249, 219], variant: ItemVariant::BodyconDress },
    FashionItem { id: "dress_asp_ice", name: "Сукня «Снігова королева»", category: Category::Dress, boutique_id: "alpine_luxe", price: 1850, currency: Currency::Coins, vip_price_coins: 0, vip_only: false, style_points: 205, tags: &["Люкс", "Гламур"], color: [116, 192, 252], accent: [255, 255, 255], variant: ItemVariant::Gown },

    // VIP Boutique
    FashionItem { id: "dress_vip_goddess", name: "Сукня «Богиня Олімпу»", category: Category::Dress, boutique_id: "vip_vault", price: 14, currency: Currency::Diamonds, vip_price_coins: 650, vip_only: true, style_points: 155, tags: &["Люкс", "Гламур", "Романтика"], color: [255, 249, 240], accent: [234, 179, 8], variant: ItemVariant::Gown },
    FashionItem { id: "dress_vip_midnight", name: "Сукня «Північна Зірка»", category: Category::Dress, boutique_id: "vip_vault", price: 16, currency: Currency::Diamonds, vip_price_coins: 750, vip_only: true, style_points: 175, tags: &["Люкс", "Клуб", "Гламур"], color: [29, 17, 69], accent: [102, 217, 232], variant: ItemVariant::Gown },
    FashionItem { id: "acc_vip_crown", name: "Корона «Королева Модниць»", category: Category::Accessory, boutique_id: "vip_vault", price: 12, currency: Currency::Diamonds, vip_price_coins: 500, vip_only: true, style_points: 120, tags: &["Люкс", "Гламур"], color: [255, 212, 59], accent: [255, 107, 157], variant: ItemVariant::Tiara },
    FashionItem { id: "bag_vip_diamond", name: "Діамантовий клатч VIP", category: Category::Bag, boutique_id: "vip_vault", price: 10, currency: Currency::Diamonds, vip_price_coins: 420, vip_only: true, style_points: 98, tags: &["Люкс", "Клуб"], color: [229, 219, 255], accent: [255, 212, 59], variant: ItemVariant::Clutch },
];

pub const SKIN_TONES: &[NamedColor] = &[
    NamedColor { id: "porcelain", name: "Порцеляна", rgb: [253, 226, 210], shadow: [239, 192, 167] },
    NamedColor { id: "peach", name: "Персик", rgb: [246, 200, 168], shadow: [222, 159, 121] },
    NamedColor { id: "golden", name: "Засмага", rgb: [226, 166, 122], shadow: [194, 129, 84] },
    NamedColor { id: "caramel", name: "Карамель", rgb: [184, 118, 75], shadow: [145, 84, 47] },
    NamedColor { id: "espresso", name: "Шоколад", rgb: [122, 73, 48], shadow: [87, 48, 29] },
];

pub const HAIR_STYLES: &[HairStyleDef] = &[
    HairStyleDef { id: "waves", name: "Голлівудські хвилі", price: 0, currency: Currency::Coins },
    HairStyleDef { id: "sleek", name: "Шовкове пряме", price: 0, currency: Currency::Coins },
    HairStyleDef { id: "bob", name: "Паризьке каре", price: 120, currency: Currency::Coins },
    HairStyleDef { id: "bun", name: "Високий пучок", price: 180, currency: Currency::Coins },
    HairStyleDef { id: "ponytail", name: "Гламурний хвіст", price: 240, currency: Currency::Coins },
    HairStyleDef { id: "curls", name: "Розкішні локони", price: 5, currency: Currency::Diamonds },
];

pub const HAIR_COLORS: &[NamedColor] = &[
    NamedColor { id: "blonde", name: "Блонд", rgb: [241, 194, 125], shadow: [199, 146, 72] },
    NamedColor { id: "chestnut", name: "Каштан", rgb: [111, 62, 38], shadow: [74, 38, 21] },
    NamedColor { id: "raven", name: "Чорний", rgb: [30, 25, 38], shadow: [13, 10, 18] },
    NamedColor { id: "auburn", name: "Рудий", rgb: [184, 66, 40], shadow: [128, 40, 21] },
    NamedColor { id: "platinum", name: "Платина", rgb: [236, 231, 242], shadow: [196, 187, 209] },
    NamedColor { id: "rose", name: "Рожевий", rgb: [244, 114, 182], shadow: [190, 24, 93] },
];

pub const EYE_COLORS: &[NamedColor] = &[
    NamedColor { id: "blue", name: "Сапфір", rgb: [59, 130, 246], shadow: [30, 64, 175] },
    NamedColor { id: "green", name: "Смарагд", rgb: [16, 185, 129], shadow: [6, 95, 70] },
    NamedColor { id: "hazel", name: "Горіх", rgb: [146, 84, 43], shadow: [92, 50, 20] },
    NamedColor { id: "violet", name: "Аметист", rgb: [147, 51, 234], shadow: [88, 28, 135] },
    NamedColor { id: "dark", name: "Онікс", rgb: [39, 32, 46], shadow: [15, 10, 20] },
];

pub const LIP_COLORS: &[NamedColor] = &[
    NamedColor { id: "rose", name: "Троянда", rgb: [236, 72, 153], shadow: [190, 24, 93] },
    NamedColor { id: "ruby", name: "Рубін", rgb: [220, 38, 38], shadow: [153, 27, 27] },
    NamedColor { id: "nude", name: "Нюд", rgb: [217, 138, 124], shadow: [168, 95, 82] },
    NamedColor { id: "berry", name: "Ягода", rgb: [157, 23, 77], shadow: [110, 12, 50] },
    NamedColor { id: "coral", name: "Корал", rgb: [249, 115, 22], shadow: [194, 65, 12] },
];

pub const PARTIES: &[Party] = &[
    Party {
        id: "soho_rooftop",
        name: "Вечірка на даху Сохо",
        city_id: "ny",
        unlock_level: 1,
        dress_code_tag: "Гламур",
        dress_code_count: 1,
        charm_cost: 2,
        reward_coins: 220,
        reward_xp: 45,
        reward_fame: 30,
        reward_vip: 1,
        desc: "Стартова вечірка в Нью-Йорку. Одягни 1+ річ з тегом #Гламур!",
        rivals: &[
            Rival { name: "Хлоя", title: "Блогерка Сохо", style: 28, wardrobe: 45, friends: 15 },
            Rival { name: "Медісон", title: "Стилістка", style: 42, wardrobe: 65, friends: 20 },
            Rival { name: "Блер", title: "Королева даху", style: 58, wardrobe: 90, friends: 28 },
        ],
    },
    Party {
        id: "la_pool_party",
        name: "Вечірка в Малібу",
        city_id: "la",
        unlock_level: 2,
        dress_code_tag: "Бохо",
        dress_code_count: 1,
        charm_cost: 2,
        reward_coins: 340,
        reward_xp: 70,
        reward_fame: 55,
        reward_vip: 1,
        desc: "Сонце і каліфорнійський шик. Дрес-код: #Бохо.",
        rivals: &[
            Rival { name: "Сієнна", title: "Модель LA", style: 55, wardrobe: 110, friends: 30 },
            Rival { name: "Аріана", title: "Інфлюенсерка", style: 75, wardrobe: 145, friends: 40 },
            Rival { name: "Скарлетт", title: "Зірка пляжу", style: 95, wardrobe: 180, friends: 50 },
        ],
    },
    Party {
        id: "paris_cocktail",
        name: "Коктейль у Парижі",
        city_id: "paris",
        unlock_level: 3,
        dress_code_tag: "Романтика",
        dress_code_count: 2,
        charm_cost: 3,
        reward_coins: 520,
        reward_xp: 110,
        reward_fame: 90,
        reward_vip: 1,
        desc: "Закритий показ у центрі Парижа. Дрес-код: 2+ #Романтика.",
        rivals: &[
            Rival { name: "Каміль", title: "Редакторка Vogue", style: 95, wardrobe: 210, friends: 55 },
            Rival { name: "Амелі", title: "Муза кутюр’є", style: 120, wardrobe: 260, friends: 70 },
            Rival { name: "Селін", title: "Ікона Парижа", style: 150, wardrobe: 320, friends: 85 },
        ],
    },
    Party {
        id: "london_rock_night",
        name: "Рок-ніч у Лондоні",
        city_id: "london",
        unlock_level: 5,
        dress_code_tag: "Рок",
        dress_code_count: 2,
        charm_cost: 3,
        reward_coins: 760,
        reward_xp: 160,
        reward_fame: 140,
        reward_vip: 1,
        desc: "Гучна афтерпаті в Кемдені! Дрес-код: 2+ #Рок.",
        rivals: &[
            Rival { name: "Рубі", title: "Гітаристка", style: 140, wardrobe: 350, friends: 90 },
            Rival { name: "Вікторія", title: "Дизайнерка", style: 175, wardrobe: 420, friends: 110 },
            Rival { name: "Шарлотта", title: "Рок-діва", style: 215, wardrobe: 510, friends: 130 },
        ],
    },
    Party {
        id: "vegas_vip_ball",
        name: "Золотий VIP-бал у Вегасі",
        city_id: "vegas",
        unlock_level: 9,
        dress_code_tag: "Люкс",
        dress_code_count: 2,
        charm_cost: 4,
        reward_coins: 1650,
        reward_xp: 360,
        reward_fame: 320,
        reward_vip: 2,
        desc: "Найрозкішніша подія сезону! Дрес-код: 2+ #Люкс.",
        rivals: &[
            Rival { name: "Діана", title: "Світська левиця", style: 290, wardrobe: 880, friends: 210 },
            Rival { name: "Вероніка", title: "Топ-модель", style: 345, wardrobe: 1050, friends: 245 },
            Rival { name: "Міранда", title: "Легенда моди", style: 410, wardrobe: 1280, friends: 280 },
        ],
    },
];

pub const BOYFRIENDS: &[Boyfriend] = &[
    Boyfriend { id: "alex_ny", name: "Алекс", role: "Модний фотограф", city_id: "ny", favorite_tag: "Гламур", bio: "Знімає обкладинки в Сохо, обожнює гламур.", gift_coins: 180, gift_diamonds: 1, color: [255, 107, 157] },
    Boyfriend { id: "kai_la", name: "Кай", role: "Актор Голлівуду", city_id: "la", favorite_tag: "Бохо", bio: "Зірка фільмів, любить прогулянки в Малібу.", gift_coins: 280, gift_diamonds: 2, color: [255, 146, 43] },
    Boyfriend { id: "louis_paris", name: "Луї", role: "Паризький дизайнер", city_id: "paris", favorite_tag: "Романтика", bio: "Власник модного дому, цінує романтику.", gift_coins: 420, gift_diamonds: 2, color: [214, 51, 132] },
    Boyfriend { id: "liam_london", name: "Ліам", role: "Рок-музикант", city_id: "london", favorite_tag: "Рок", bio: "Збирає стадіони в Лондоні.", gift_coins: 560, gift_diamonds: 3, color: [121, 80, 242] },
    Boyfriend { id: "marcus_vegas", name: "Маркус", role: "Власник готелю", city_id: "vegas", favorite_tag: "Люкс", bio: "Дарує діаманти та VIP-запрошення.", gift_coins: 1000, gift_diamonds: 5, color: [234, 179, 8] },
];

pub const AI_FRIENDS: &[AiFriend] = &[
    AiFriend { id: "f_alina", name: "Аліна", city: "Нью-Йорк", style_bonus: 18, cost_coins: 100, unlock_level: 1, color: [255, 126, 182] },
    AiFriend { id: "f_sofia", name: "Софія", city: "Нью-Йорк", style_bonus: 26, cost_coins: 220, unlock_level: 1, color: [168, 85, 247] },
    AiFriend { id: "f_kira", name: "Кіра", city: "Лос-Анджелес", style_bonus: 38, cost_coins: 380, unlock_level: 2, color: [251, 146, 60] },
    AiFriend { id: "f_elena", name: "Єва", city: "Париж", style_bonus: 54, cost_coins: 550, unlock_level: 3, color: [244, 63, 94] },
    AiFriend { id: "f_chloe", name: "Марго", city: "Лондон", style_bonus: 72, cost_coins: 820, unlock_level: 5, color: [16, 185, 129] },
    AiFriend { id: "f_victoria", name: "Вікторія", city: "Лас-Вегас", style_bonus: 125, cost_coins: 1800, unlock_level: 9, color: [234, 179, 8] },
];

pub const LEADERBOARD_NPCS: &[(&str, &str, u32, u32)] = &[
    ("Міранда П.", "Аспен", 2400, 14),
    ("Селін Л.", "Париж", 1850, 12),
    ("Акіра Т.", "Токіо", 1420, 10),
    ("Вероніка В.", "Лас-Вегас", 1080, 9),
    ("Шарлотта К.", "Лондон", 790, 7),
    ("Скарлетт Р.", "Лос-Анджелес", 540, 5),
    ("Блер У.", "Нью-Йорк", 340, 4),
    ("Амелі Д.", "Париж", 210, 3),
    ("Медісон С.", "Нью-Йорк", 120, 2),
    ("Хлоя М.", "Нью-Йорк", 45, 1),
];

pub fn find_item(id: &str) -> Option<&'static FashionItem> {
    ITEMS.iter().find(|i| i.id == id)
}

pub fn xp_for_level(level: u32) -> u32 {
    (80.0 * 1.38_f64.powi((level.saturating_sub(1)) as i32)) as u32
}

pub fn salary_for_level(level: u32) -> u32 {
    120 + level * 55
}
