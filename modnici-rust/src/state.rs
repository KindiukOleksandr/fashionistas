use crate::data::*;
use rand::Rng;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;
use std::path::PathBuf;

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Equipped {
    pub dress: Option<String>,
    pub top: Option<String>,
    pub bottom: Option<String>,
    pub shoes: Option<String>,
    pub bag: Option<String>,
    pub accessory: Option<String>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Appearance {
    pub skin_tone: String,
    pub hair_style: String,
    pub hair_color: String,
    pub eye_color: String,
    pub lip_color: String,
}

#[derive(Clone, Debug, Default, Serialize, Deserialize)]
pub struct Relationship {
    pub hearts: u32,
    pub level: u32,
}

#[derive(Clone, Debug, Default, Serialize, Deserialize)]
pub struct PartyProgress {
    pub wins: u32,
    pub completed: u32,
}

#[derive(Clone, Debug, Default, Serialize, Deserialize)]
pub struct Stats {
    pub racks_searched: u32,
    pub salon_visits: u32,
    pub battles_won: u32,
    pub parties_completed: u32,
    pub dates_done: u32,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct GameState {
    pub player_name: String,
    pub level: u32,
    pub xp: u32,
    pub coins: u32,
    pub diamonds: u32,
    pub energy: u32,
    pub max_energy: u32,
    pub charm: u32,
    pub max_charm: u32,
    pub vip_cards: u32,
    pub fame: u32,
    pub current_city: String,
    pub owned_items: Vec<String>,
    pub owned_hair: Vec<String>,
    pub equipped: Equipped,
    pub appearance: Appearance,
    pub friends: Vec<String>,
    pub boyfriends: HashMap<String, Relationship>,
    pub party_progress: HashMap<String, PartyProgress>,
    pub claimed_quests: Vec<String>,
    pub dark_mode: bool,
    pub stats: Stats,
}

impl Default for GameState {
    fn default() -> Self {
        Self {
            player_name: "Модниця".to_string(),
            level: 1,
            xp: 0,
            coins: 450,
            diamonds: 12,
            energy: 30,
            max_energy: 30,
            charm: 10,
            max_charm: 10,
            vip_cards: 0,
            fame: 10,
            current_city: "ny".to_string(),
            owned_items: vec![
                "top_starter_pink".into(),
                "bot_starter_jeans".into(),
                "shoe_starter_flats".into(),
            ],
            owned_hair: vec!["waves".into(), "sleek".into()],
            equipped: Equipped {
                dress: None,
                top: Some("top_starter_pink".into()),
                bottom: Some("bot_starter_jeans".into()),
                shoes: Some("shoe_starter_flats".into()),
                bag: None,
                accessory: None,
            },
            appearance: Appearance {
                skin_tone: "peach".into(),
                hair_style: "waves".into(),
                hair_color: "blonde".into(),
                eye_color: "blue".into(),
                lip_color: "rose".into(),
            },
            friends: Vec::new(),
            boyfriends: HashMap::new(),
            party_progress: HashMap::new(),
            claimed_quests: Vec::new(),
            dark_mode: false,
            stats: Stats::default(),
        }
    }
}

pub struct BattleReport {
    pub rival_name: String,
    pub dress_code_met: bool,
    pub player_won: bool,
    pub party_completed: bool,
    pub rounds: [(&'static str, u32, u32, bool); 3],
}

impl GameState {
    pub fn save_path() -> PathBuf {
        let mut p = std::env::current_exe()
            .ok()
            .and_then(|e| e.parent().map(|d| d.to_path_buf()))
            .unwrap_or_else(|| PathBuf::from("."));
        p.push("modnici_save.json");
        p
    }

    pub fn load_or_default() -> Self {
        let path = Self::save_path();
        fs::read_to_string(path)
            .ok()
            .and_then(|s| serde_json::from_str(&s).ok())
            .unwrap_or_default()
    }

    pub fn save(&self) {
        if let Ok(json) = serde_json::to_string_pretty(self) {
            let _ = fs::write(Self::save_path(), json);
        }
    }

    pub fn equipped_items(&self) -> Vec<&'static FashionItem> {
        let ids = [
            &self.equipped.dress,
            &self.equipped.top,
            &self.equipped.bottom,
            &self.equipped.shoes,
            &self.equipped.bag,
            &self.equipped.accessory,
        ];
        ids.iter()
            .filter_map(|opt| opt.as_deref().and_then(find_item))
            .collect()
    }

    pub fn style_score(&self) -> u32 {
        self.equipped_items().iter().map(|i| i.style_points).sum()
    }

    pub fn wardrobe_score(&self) -> u32 {
        self.owned_items
            .iter()
            .filter_map(|id| find_item(id))
            .map(|i| i.style_points)
            .sum()
    }

    pub fn friends_score(&self) -> u32 {
        let bonus: u32 = self
            .friends
            .iter()
            .filter_map(|fid| AI_FRIENDS.iter().find(|f| f.id == fid))
            .map(|f| f.style_bonus)
            .sum();
        12 + bonus
    }

    pub fn active_tags(&self) -> HashMap<&'static str, u32> {
        let mut map = HashMap::new();
        for item in self.equipped_items() {
            for &tag in item.tags {
                *map.entry(tag).or_insert(0) += 1;
            }
        }
        map
    }

    pub fn gain_xp(&mut self, amount: u32) -> Option<String> {
        self.xp += amount;
        let mut leveled = false;
        while self.xp >= xp_for_level(self.level) {
            self.xp -= xp_for_level(self.level);
            self.level += 1;
            self.coins += 150 + self.level * 40;
            self.diamonds += 3;
            self.max_energy += 2;
            self.max_charm += 1;
            self.energy = self.max_energy;
            self.charm = self.max_charm;
            leveled = true;
        }
        self.save();
        if leveled {
            Some(format!("Новий рівень {}! +3 алмази та повна енергія!", self.level))
        } else {
            None
        }
    }

    pub fn equip_item(&mut self, item_id: &str) {
        let Some(item) = find_item(item_id) else { return };
        match item.category {
            Category::Dress => {
                if self.equipped.dress.as_deref() == Some(item_id) {
                    self.equipped.dress = None;
                    self.equipped.top = self.owned_items.iter().find(|id| find_item(id).map(|i| i.category == Category::Top).unwrap_or(false)).cloned();
                    self.equipped.bottom = self.owned_items.iter().find(|id| find_item(id).map(|i| i.category == Category::Bottom).unwrap_or(false)).cloned();
                } else {
                    self.equipped.dress = Some(item_id.to_string());
                    self.equipped.top = None;
                    self.equipped.bottom = None;
                }
            }
            Category::Top => {
                self.equipped.dress = None;
                self.equipped.top = Some(item_id.to_string());
                if self.equipped.bottom.is_none() {
                    self.equipped.bottom = self.owned_items.iter().find(|id| find_item(id).map(|i| i.category == Category::Bottom).unwrap_or(false)).cloned();
                }
            }
            Category::Bottom => {
                self.equipped.dress = None;
                self.equipped.bottom = Some(item_id.to_string());
                if self.equipped.top.is_none() {
                    self.equipped.top = self.owned_items.iter().find(|id| find_item(id).map(|i| i.category == Category::Top).unwrap_or(false)).cloned();
                }
            }
            Category::Shoes => {
                self.equipped.shoes = if self.equipped.shoes.as_deref() == Some(item_id) { None } else { Some(item_id.to_string()) };
            }
            Category::Bag => {
                self.equipped.bag = if self.equipped.bag.as_deref() == Some(item_id) { None } else { Some(item_id.to_string()) };
            }
            Category::Accessory => {
                self.equipped.accessory = if self.equipped.accessory.as_deref() == Some(item_id) { None } else { Some(item_id.to_string()) };
            }
        }
        self.save();
    }

    pub fn buy_item(&mut self, item: &'static FashionItem, discount: f32, use_vip_card: bool) -> Result<String, String> {
        if self.owned_items.iter().any(|id| id == item.id) {
            self.equip_item(item.id);
            return Ok(format!("«{}» вже у шафі — приміряно!", item.name));
        }

        if item.vip_only && use_vip_card {
            if self.vip_cards < 1 {
                return Err("Потрібна VIP-карта (вигравай вечірки)!".into());
            }
            let coin_cost = ((item.vip_price_coins as f32) * (1.0 - discount)).round() as u32;
            if self.coins < coin_cost {
                return Err(format!("Потрібно {} монет!", coin_cost));
            }
            self.vip_cards -= 1;
            self.coins -= coin_cost;
            self.owned_items.push(item.id.to_string());
            self.equip_item(item.id);
            self.gain_xp(25);
            return Ok(format!("Куплено VIP-річ «{}»!", item.name));
        }

        let final_price = ((item.price as f32) * (1.0 - discount)).round().max(1.0) as u32;
        match item.currency {
            Currency::Coins => {
                if self.coins < final_price {
                    return Err(format!("Недостатньо монет (потрібно {})!", final_price));
                }
                self.coins -= final_price;
                self.owned_items.push(item.id.to_string());
                self.equip_item(item.id);
                self.gain_xp(12);
            }
            Currency::Diamonds => {
                if self.diamonds < final_price {
                    return Err(format!("Недостатньо алмазів (потрібно {})!", final_price));
                }
                self.diamonds -= final_price;
                self.owned_items.push(item.id.to_string());
                self.equip_item(item.id);
                self.gain_xp(20);
            }
        }
        Ok(format!("Куплено «{}» (+{} до стилю)!", item.name, item.style_points))
    }

    pub fn run_style_battle(&mut self, party: &'static Party) -> Result<BattleReport, String> {
        if self.charm < party.charm_cost {
            return Err(format!("Потрібно {} Чарівності!", party.charm_cost));
        }
        let prog = self.party_progress.entry(party.id.to_string()).or_default().clone();
        let rival_idx = (prog.wins as usize).min(party.rivals.len() - 1);
        let rival = &party.rivals[rival_idx];

        let tags = self.active_tags();
        let tag_count = *tags.get(party.dress_code_tag).unwrap_or(&0);
        let dress_code_met = tag_count >= party.dress_code_count;
        let base_style = self.style_score();
        let p_style = if dress_code_met {
            base_style + (base_style as f32 * 0.35) as u32 + 18
        } else {
            base_style
        };
        let p_wardrobe = self.wardrobe_score();
        let p_friends = self.friends_score();

        let mut rng = rand::thread_rng();
        let mut jitter = |v: u32| -> u32 {
            ((v as f32) * rng.gen_range(0.96..1.04)).round() as u32
        };

        let s_val = jitter(p_style);
        let w_val = jitter(p_wardrobe);
        let f_val = jitter(p_friends);

        let rounds = [
            ("Стиль образу", s_val, rival.style, s_val >= rival.style),
            ("Сила гардеробу", w_val, rival.wardrobe, w_val >= rival.wardrobe),
            ("Подружки", f_val, rival.friends, f_val >= rival.friends),
        ];
        let wins_in_battle = rounds.iter().filter(|r| r.3).count();
        let player_won = wins_in_battle >= 2;

        self.charm -= party.charm_cost;
        let mut party_completed = false;

        let mut reward_coins = if player_won { (party.reward_coins as f32 * 0.35) as u32 } else { 25 };
        let mut reward_xp = if player_won { (party.reward_xp as f32 * 0.4) as u32 } else { 10 };
        let mut reward_fame = if player_won { (party.reward_fame as f32 * 0.35) as u32 } else { 4 };

        if player_won {
            self.stats.battles_won += 1;
            let entry = self.party_progress.entry(party.id.to_string()).or_default();
            entry.wins += 1;
            if entry.wins >= 3 {
                entry.wins = 0;
                entry.completed += 1;
                party_completed = true;
                self.stats.parties_completed += 1;
                reward_coins += party.reward_coins;
                reward_xp += party.reward_xp;
                reward_fame += party.reward_fame;
                self.vip_cards += party.reward_vip;
            }
        }

        self.coins += reward_coins;
        self.fame += reward_fame;
        self.gain_xp(reward_xp);

        Ok(BattleReport {
            rival_name: rival.name.to_string(),
            dress_code_met,
            player_won,
            party_completed,
            rounds,
        })
    }

    pub fn flirt_or_date(&mut self, bf: &'static Boyfriend, is_date: bool) -> Result<String, String> {
        let cost = if is_date { 3 } else { 1 };
        if self.charm < cost {
            return Err(format!("Потрібно {} Чарівності!", cost));
        }
        self.charm -= cost;
        let tags = self.active_tags();
        let bonus = *tags.get(bf.favorite_tag).unwrap_or(&0) >= 1;
        let base_hearts = if is_date { 35 } else { 14 };
        let gain = if bonus { (base_hearts as f32 * 1.5) as u32 } else { base_hearts };

        let rel = self.boyfriends.entry(bf.id.to_string()).or_insert(Relationship { hearts: 0, level: 1 });
        if rel.level == 0 { rel.level = 1; }
        rel.hearts += gain;
        let threshold = rel.level * 100;
        let mut msg = format!(
            "{} з {}: +{} сердечок{}",
            if is_date { "Побачення" } else { "Флірт" },
            bf.name,
            gain,
            if bonus { " (бонус x1.5 за стиль!)" } else { "" }
        );

        let mut add_coins = if is_date { 60 } else { 20 };
        if rel.hearts >= threshold {
            rel.hearts -= threshold;
            rel.level += 1;
            add_coins += bf.gift_coins;
            self.diamonds += bf.gift_diamonds;
            msg = format!("{} дарує подарунок за {} рівень: +{} монет, +{} алмазів!", bf.name, rel.level, bf.gift_coins, bf.gift_diamonds);
        }

        self.coins += add_coins;
        self.fame += if is_date { 12 } else { 4 };
        self.stats.dates_done += 1;
        self.gain_xp(if is_date { 22 } else { 8 });
        Ok(msg)
    }
}
