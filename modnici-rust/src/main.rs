mod data;
mod doll;
mod state;

use data::*;
use eframe::egui::{self, Color32, RichText, Rounding, Stroke, Vec2};
use rand::seq::SliceRandom;
use rand::Rng;
use state::{BattleReport, GameState};
use std::time::{Duration, Instant};

#[derive(Clone, Copy, PartialEq, Eq)]
enum Tab {
    Shopping,
    Wardrobe,
    Salon,
    Parties,
    Dating,
    Social,
}

struct ModniciApp {
    state: GameState,
    tab: Tab,
    active_boutique: Option<&'static Boutique>,
    rack_results: Vec<(&'static FashionItem, f32)>,
    preview_item: Option<&'static FashionItem>,
    wardrobe_cat: Option<Category>,
    wardrobe_tag: Option<&'static str>,
    selected_party_idx: usize,
    last_battle: Option<BattleReport>,
    toast: Option<(String, Instant)>,
    last_energy_tick: Instant,
    last_charm_tick: Instant,
    last_salary: Instant,
}

impl ModniciApp {
    fn new(cc: &eframe::CreationContext<'_>) -> Self {
        // Load a Cyrillic-capable system font if available so Ukrainian text renders crisply on Linux & Windows
        let mut fonts = egui::FontDefinitions::default();
        let candidate_paths = [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/ubuntu/Ubuntu-R.ttf",
            "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
            "C:\\Windows\\Fonts\\segoeui.ttf",
            "C:\\Windows\\Fonts\\arial.ttf",
        ];
        for path in candidate_paths {
            if let Ok(bytes) = std::fs::read(path) {
                fonts.font_data.insert("cyrillic".to_owned(), egui::FontData::from_owned(bytes));
                fonts.families.entry(egui::FontFamily::Proportional).or_default().insert(0, "cyrillic".to_owned());
                break;
            }
        }
        cc.egui_ctx.set_fonts(fonts);

        Self {
            state: GameState::load_or_default(),
            tab: Tab::Shopping,
            active_boutique: None,
            rack_results: Vec::new(),
            preview_item: None,
            wardrobe_cat: None,
            wardrobe_tag: None,
            selected_party_idx: 0,
            last_battle: None,
            toast: None,
            last_energy_tick: Instant::now(),
            last_charm_tick: Instant::now(),
            last_salary: Instant::now() - Duration::from_secs(60),
        }
    }

    fn show_toast(&mut self, msg: impl Into<String>) {
        self.toast = Some((msg.into(), Instant::now()));
    }

    fn apply_theme(&self, ctx: &egui::Context) {
        let mut visuals = if self.state.dark_mode {
            egui::Visuals::dark()
        } else {
            egui::Visuals::light()
        };
        if self.state.dark_mode {
            visuals.panel_fill = Color32::from_rgb(26, 12, 22);
            visuals.window_fill = Color32::from_rgb(38, 18, 32);
        } else {
            visuals.panel_fill = Color32::from_rgb(255, 246, 250);
            visuals.window_fill = Color32::WHITE;
        }
        visuals.selection.bg_fill = Color32::from_rgb(230, 46, 131);
        visuals.widgets.active.bg_fill = Color32::from_rgb(230, 46, 131);
        visuals.widgets.hovered.bg_stroke = Stroke::new(1.5, Color32::from_rgb(255, 92, 168));
        ctx.set_visuals(visuals);
    }

    fn tick_regen(&mut self) {
        if self.last_energy_tick.elapsed() >= Duration::from_secs(7) {
            self.last_energy_tick = Instant::now();
            if self.state.energy < self.state.max_energy {
                self.state.energy += 1;
            }
        }
        if self.last_charm_tick.elapsed() >= Duration::from_secs(10) {
            self.last_charm_tick = Instant::now();
            if self.state.charm < self.state.max_charm {
                self.state.charm += 1;
            }
        }
    }

    fn current_city(&self) -> &'static City {
        CITIES.iter().find(|c| c.id == self.state.current_city).unwrap_or(&CITIES[0])
    }
}

impl eframe::App for ModniciApp {
    fn update(&mut self, ctx: &egui::Context, _frame: &mut eframe::Frame) {
        self.tick_regen();
        self.apply_theme(ctx);
        ctx.request_repaint_after(Duration::from_millis(500));

        let pink = Color32::from_rgb(230, 46, 131);
        let plum = Color32::from_rgb(82, 16, 48);

        // Top HUD
        egui::TopBottomPanel::top("hud_panel")
            .frame(egui::Frame::none().fill(plum).inner_margin(egui::Margin::symmetric(16.0, 10.0)))
            .show(ctx, |ui| {
                ui.horizontal_wrapped(|ui| {
                    ui.label(RichText::new("Модниці: Новий сезон (Rust 144 FPS)").strong().size(18.0).color(Color32::WHITE));
                    ui.separator();

                    let xp_need = xp_for_level(self.state.level);
                    ui.label(RichText::new(format!("Рів. {} ({}/{} XP)", self.state.level, self.state.xp, xp_need)).color(Color32::from_rgb(255, 212, 59)).strong());
                    ui.separator();

                    // Salary / Coins button
                    let sal_left = 60u64.saturating_sub(self.last_salary.elapsed().as_secs());
                    let sal_text = if sal_left == 0 {
                        format!("Монети: {} (+{}!)", self.state.coins, salary_for_level(self.state.level))
                    } else {
                        format!("Монети: {} ({}с)", self.state.coins, sal_left)
                    };
                    if ui.button(RichText::new(sal_text).strong()).clicked() {
                        if sal_left == 0 {
                            let amt = salary_for_level(self.state.level);
                            self.state.coins += amt;
                            self.last_salary = Instant::now();
                            self.state.save();
                            self.show_toast(format!("Отримано зарплату: +{} монет!", amt));
                        }
                    }

                    ui.label(RichText::new(format!("Алмази: {}", self.state.diamonds)).color(Color32::from_rgb(125, 211, 252)).strong());

                    if ui.button(format!("Енергія: {}/{} (+Кава 45)", self.state.energy, self.state.max_energy)).clicked() {
                        if self.state.energy < self.state.max_energy && self.state.coins >= 45 {
                            self.state.coins -= 45;
                            self.state.energy = self.state.max_energy;
                            self.state.save();
                            self.show_toast("Лате відновив усю Енергію!");
                        }
                    }

                    if ui.button(format!("Чарівність: {}/{} (+Парфуми 60)", self.state.charm, self.state.max_charm)).clicked() {
                        if self.state.charm < self.state.max_charm && self.state.coins >= 60 {
                            self.state.coins -= 60;
                            self.state.charm = self.state.max_charm;
                            self.state.save();
                            self.show_toast("Парфуми відновили всю Чарівність!");
                        }
                    }

                    ui.label(RichText::new(format!("VIP-карти: {}", self.state.vip_cards)).color(Color32::from_rgb(255, 212, 59)).strong());

                    if ui.button(if self.state.dark_mode { "Світла тема" } else { "Темна тема" }).clicked() {
                        self.state.dark_mode = !self.state.dark_mode;
                        self.state.save();
                    }
                });
            });

        // Navigation Ribbon
        egui::TopBottomPanel::top("nav_panel").show(ctx, |ui| {
            ui.add_space(4.0);
            ui.horizontal_wrapped(|ui| {
                let tabs = [
                    (Tab::Shopping, "Шопінг і Міста"),
                    (Tab::Wardrobe, "Гардероб"),
                    (Tab::Salon, "Салон краси"),
                    (Tab::Parties, "Вечірки і Битви"),
                    (Tab::Dating, "Побачення"),
                    (Tab::Social, "Подружки і Рейтинг"),
                ];
                for (t, lbl) in tabs {
                    let selected = self.tab == t;
                    let btn = egui::Button::new(RichText::new(lbl).strong().color(if selected { Color32::WHITE } else { ui.visuals().text_color() }))
                        .fill(if selected { pink } else { Color32::TRANSPARENT })
                        .rounding(Rounding::same(16.0));
                    if ui.add(btn).clicked() {
                        self.tab = t;
                        self.preview_item = None;
                    }
                }
            });
            ui.add_space(4.0);
        });

        // Toast bar at bottom
        if let Some((msg, when)) = &self.toast {
            if when.elapsed() < Duration::from_secs(4) {
                egui::TopBottomPanel::bottom("toast_panel")
                    .frame(egui::Frame::none().fill(pink).inner_margin(egui::Margin::symmetric(16.0, 8.0)))
                    .show(ctx, |ui| {
                        ui.label(RichText::new(msg).color(Color32::WHITE).strong());
                    });
            }
        }

        // Left Persistent Doll Panel
        let city = self.current_city();
        egui::SidePanel::left("doll_panel")
            .resizable(false)
            .exact_width(290.0)
            .show(ctx, |ui| {
                ui.vertical_centered(|ui| {
                    ui.add_space(8.0);
                    ui.label(RichText::new(format!("{} • Слава: {}", city.name, self.state.fame)).strong().size(15.0));
                    if let Some(pv) = self.preview_item {
                        ui.horizontal(|ui| {
                            ui.label(RichText::new(format!("Примірка: {}", pv.name)).color(pink).strong());
                            if ui.small_button("Зняти").clicked() {
                                self.preview_item = None;
                            }
                        });
                    }
                    ui.add_space(6.0);
                    doll::draw_doll_stage(ui, &self.state, self.preview_item, city);
                    ui.add_space(10.0);

                    egui::Grid::new("stats_grid").num_columns(3).spacing(Vec2::new(16.0, 4.0)).show(ui, |ui| {
                        ui.vertical_centered(|ui| {
                            ui.label(RichText::new(self.state.style_score().to_string()).strong().size(18.0).color(pink));
                            ui.small("Стиль");
                        });
                        ui.vertical_centered(|ui| {
                            ui.label(RichText::new(self.state.wardrobe_score().to_string()).strong().size(18.0).color(pink));
                            ui.small("Шафа");
                        });
                        ui.vertical_centered(|ui| {
                            ui.label(RichText::new(self.state.friends_score().to_string()).strong().size(18.0).color(pink));
                            ui.small("Подружки");
                        });
                    });

                    ui.add_space(8.0);
                    let tags = self.state.active_tags();
                    ui.horizontal_wrapped(|ui| {
                        for (tag, count) in tags {
                            ui.label(RichText::new(format!("#{} x{}", tag, count)).small().color(pink));
                        }
                    });
                });
            });

        // Main Right Content
        egui::CentralPanel::default().show(ctx, |ui| {
            egui::ScrollArea::vertical().show(ui, |ui| match self.tab {
                Tab::Shopping => self.ui_shopping(ui, pink),
                Tab::Wardrobe => self.ui_wardrobe(ui, pink),
                Tab::Salon => self.ui_salon(ui, pink),
                Tab::Parties => self.ui_parties(ui, pink),
                Tab::Dating => self.ui_dating(ui, pink),
                Tab::Social => self.ui_social(ui, pink),
            });
        });
    }
}

impl ModniciApp {
    fn ui_shopping(&mut self, ui: &mut egui::Ui, pink: Color32) {
        if let Some(boutique) = self.active_boutique {
            if ui.button("<- Назад до карти міст").clicked() {
                self.active_boutique = None;
                self.rack_results.clear();
                self.preview_item = None;
                return;
            }
            ui.heading(RichText::new(boutique.name).color(pink).strong());
            ui.label(format!("{} • Пошук стійки: {} енергії", boutique.desc, boutique.energy_cost));
            ui.add_space(10.0);

            ui.horizontal(|ui| {
                for rack_name in ["Нова колекція", "Стійка трендів", "Розпродаж -30%"] {
                    if ui.add(egui::Button::new(format!("Оглянути: {} (-{} Ен.)", rack_name, boutique.energy_cost)).min_size(Vec2::new(180.0, 42.0))).clicked() {
                        if self.state.energy < boutique.energy_cost {
                            self.show_toast("Недостатньо енергії! Випий каву або зачекай кілька секунд.");
                        } else {
                            self.state.energy -= boutique.energy_cost;
                            self.state.stats.racks_searched += 1;
                            self.state.gain_xp(6);
                            let mut pool: Vec<&'static FashionItem> = ITEMS.iter().filter(|i| i.boutique_id == boutique.id).collect();
                            let mut rng = rand::thread_rng();
                            pool.shuffle(&mut rng);
                            self.rack_results = pool
                                .into_iter()
                                .take(4)
                                .map(|item| (item, if rng.gen_bool(0.35) { 0.30 } else { 0.0 }))
                                .collect();
                        }
                    }
                }
            });

            ui.add_space(14.0);
            let mut action: Option<(usize, bool)> = None;
            let mut preview_req: Option<&'static FashionItem> = None;

            for (idx, &(item, discount)) in self.rack_results.iter().enumerate() {
                let owned = self.state.owned_items.iter().any(|id| id == item.id);
                let final_price = ((item.price as f32) * (1.0 - discount)).round().max(1.0) as u32;
                egui::Frame::group(ui.style()).show(ui, |ui| {
                    ui.horizontal(|ui| {
                        let (r, _) = ui.allocate_exact_size(Vec2::new(28.0, 28.0), egui::Sense::hover());
                        ui.painter().circle_filled(r.center(), 13.0, item.color32());
                        ui.vertical(|ui| {
                            ui.label(RichText::new(format!("{}{}", item.name, if discount > 0.0 { " [-30%!]" } else { "" })).strong());
                            ui.small(format!("+{} до стилю • Теги: {}", item.style_points, item.tags.join(", ")));
                        });
                        ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                            if owned {
                                ui.label("У шафі");
                            } else {
                                let cur = if item.currency == Currency::Diamonds { "алм." } else { "мон." };
                                if ui.button(format!("Купити ({} {})", final_price, cur)).clicked() {
                                    action = Some((idx, false));
                                }
                                if item.vip_only {
                                    let vc = ((item.vip_price_coins as f32) * (1.0 - discount)).round() as u32;
                                    if ui.button(format!("1 VIP + {} мон.", vc)).clicked() {
                                        action = Some((idx, true));
                                    }
                                }
                            }
                            if ui.button("Приміряти").clicked() {
                                preview_req = Some(item);
                            }
                        });
                    });
                });
            }

            if let Some(pv) = preview_req {
                self.preview_item = Some(pv);
            }
            if let Some((idx, use_vip)) = action {
                let (item, disc) = self.rack_results[idx];
                match self.state.buy_item(item, disc, use_vip) {
                    Ok(m) => self.show_toast(m),
                    Err(e) => self.show_toast(e),
                }
            }
            return;
        }

        // VIP Boutique Banner
        egui::Frame::group(ui.style()).show(ui, |ui| {
            ui.horizontal(|ui| {
                ui.vertical(|ui| {
                    ui.label(RichText::new(VIP_BOUTIQUE.name).strong().size(16.0).color(Color32::from_rgb(245, 159, 0)));
                    ui.small(VIP_BOUTIQUE.desc);
                });
                ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                    if ui.button("Зайти у VIP Бутік").clicked() {
                        self.active_boutique = Some(&VIP_BOUTIQUE);
                        self.rack_results.clear();
                    }
                });
            });
        });

        ui.add_space(10.0);
        let city = self.current_city();
        ui.heading(RichText::new(format!("Бутіки: {}", city.name)).color(pink));
        for b in city.boutiques {
            egui::Frame::group(ui.style()).show(ui, |ui| {
                ui.horizontal(|ui| {
                    ui.vertical(|ui| {
                        ui.label(RichText::new(b.name).strong().size(15.0));
                        ui.small(format!("{} — {}", b.style, b.desc));
                    });
                    ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                        if ui.button("У бутік ->").clicked() {
                            self.active_boutique = Some(b);
                            self.rack_results.clear();
                        }
                    });
                });
            });
        }

        ui.add_space(14.0);
        ui.heading("Карта міст (7 столиць моди)");
        for c in CITIES {
            let locked = self.state.level < c.unlock_level;
            let current = self.state.current_city == c.id;
            egui::Frame::group(ui.style()).show(ui, |ui| {
                ui.horizontal(|ui| {
                    ui.vertical(|ui| {
                        ui.label(RichText::new(c.name).strong().size(15.0));
                        ui.small(c.subtitle);
                    });
                    ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                        if locked {
                            ui.label(format!("Рівень {}", c.unlock_level));
                        } else if current {
                            ui.label(RichText::new("Ти тут").color(pink).strong());
                        } else if ui.button("Полетіти сюди").clicked() {
                            self.state.current_city = c.id.to_string();
                            self.state.save();
                        }
                    });
                });
            });
        }
    }

    fn ui_wardrobe(&mut self, ui: &mut egui::Ui, pink: Color32) {
        ui.heading(RichText::new(format!("Мій гардероб ({} речей)", self.state.owned_items.len())).color(pink));
        ui.horizontal_wrapped(|ui| {
            if ui.selectable_label(self.wardrobe_cat.is_none(), "Усі").clicked() {
                self.wardrobe_cat = None;
            }
            for cat in Category::ALL {
                if ui.selectable_label(self.wardrobe_cat == Some(cat), cat.label()).clicked() {
                    self.wardrobe_cat = Some(cat);
                }
            }
        });
        ui.horizontal_wrapped(|ui| {
            if ui.selectable_label(self.wardrobe_tag.is_none(), "Будь-який тег").clicked() {
                self.wardrobe_tag = None;
            }
            for &tag in ALL_TAGS {
                if ui.selectable_label(self.wardrobe_tag == Some(tag), format!("#{}", tag)).clicked() {
                    self.wardrobe_tag = Some(tag);
                }
            }
        });

        ui.add_space(8.0);
        let owned_ids = self.state.owned_items.clone();
        let mut to_equip: Option<&'static str> = None;

        for id in &owned_ids {
            let Some(item) = find_item(id) else { continue };
            if let Some(cat) = self.wardrobe_cat {
                if item.category != cat { continue; }
            }
            if let Some(tag) = self.wardrobe_tag {
                if !item.tags.contains(&tag) { continue; }
            }
            let equipped = self.state.equipped_items().iter().any(|e| e.id == item.id);
            egui::Frame::group(ui.style()).show(ui, |ui| {
                ui.horizontal(|ui| {
                    let (r, _) = ui.allocate_exact_size(Vec2::new(24.0, 24.0), egui::Sense::hover());
                    ui.painter().circle_filled(r.center(), 11.0, item.color32());
                    ui.vertical(|ui| {
                        ui.label(RichText::new(item.name).strong());
                        ui.small(format!("+{} до стилю • {}", item.style_points, item.tags.join(", ")));
                    });
                    ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                        let lbl = if equipped { "Одягнено ✓" } else { "Одягнути" };
                        if ui.button(lbl).clicked() {
                            to_equip = Some(item.id);
                        }
                    });
                });
            });
        }
        if let Some(id) = to_equip {
            self.state.equip_item(id);
        }
    }

    fn ui_salon(&mut self, ui: &mut egui::Ui, pink: Color32) {
        ui.heading(RichText::new("Салон краси").color(pink));
        ui.add_space(8.0);

        ui.label(RichText::new("Зачіски:").strong());
        ui.horizontal_wrapped(|ui| {
            for h in HAIR_STYLES {
                let owned = self.state.owned_hair.iter().any(|x| x == h.id) || h.price == 0;
                let active = self.state.appearance.hair_style == h.id;
                let lbl = if owned {
                    h.name.to_string()
                } else {
                    format!("{} ({} {})", h.name, h.price, if h.currency == Currency::Diamonds { "алм." } else { "мон." })
                };
                if ui.selectable_label(active, lbl).clicked() {
                    if !owned {
                        match h.currency {
                            Currency::Coins if self.state.coins >= h.price => {
                                self.state.coins -= h.price;
                                self.state.owned_hair.push(h.id.to_string());
                            }
                            Currency::Diamonds if self.state.diamonds >= h.price => {
                                self.state.diamonds -= h.price;
                                self.state.owned_hair.push(h.id.to_string());
                            }
                            _ => {
                                self.show_toast("Недостатньо коштів для цієї зачіски!");
                                continue;
                            }
                        }
                    }
                    self.state.appearance.hair_style = h.id.to_string();
                    self.state.stats.salon_visits += 1;
                    self.state.save();
                }
            }
        });

        ui.add_space(10.0);
        ui.label(RichText::new("Колір волосся:").strong());
        ui.horizontal_wrapped(|ui| {
            for c in HAIR_COLORS {
                if ui.selectable_label(self.state.appearance.hair_color == c.id, c.name).clicked() {
                    self.state.appearance.hair_color = c.id.to_string();
                    self.state.save();
                }
            }
        });

        ui.add_space(10.0);
        ui.label(RichText::new("Відтінок шкіри:").strong());
        ui.horizontal_wrapped(|ui| {
            for s in SKIN_TONES {
                if ui.selectable_label(self.state.appearance.skin_tone == s.id, s.name).clicked() {
                    self.state.appearance.skin_tone = s.id.to_string();
                    self.state.save();
                }
            }
        });

        ui.add_space(10.0);
        ui.label(RichText::new("Колір очей:").strong());
        ui.horizontal_wrapped(|ui| {
            for e in EYE_COLORS {
                if ui.selectable_label(self.state.appearance.eye_color == e.id, e.name).clicked() {
                    self.state.appearance.eye_color = e.id.to_string();
                    self.state.save();
                }
            }
        });

        ui.add_space(10.0);
        ui.label(RichText::new("Помада:").strong());
        ui.horizontal_wrapped(|ui| {
            for l in LIP_COLORS {
                if ui.selectable_label(self.state.appearance.lip_color == l.id, l.name).clicked() {
                    self.state.appearance.lip_color = l.id.to_string();
                    self.state.save();
                }
            }
        });
    }

    fn ui_parties(&mut self, ui: &mut egui::Ui, pink: Color32) {
        let party = &PARTIES[self.selected_party_idx];
        let prog = self.state.party_progress.get(party.id).cloned().unwrap_or_default();
        let rival = &party.rivals[(prog.wins as usize).min(party.rivals.len() - 1)];
        let tags = self.state.active_tags();
        let tag_cnt = *tags.get(party.dress_code_tag).unwrap_or(&0);
        let dress_ok = tag_cnt >= party.dress_code_count;

        ui.heading(RichText::new(party.name).color(pink));
        ui.label(party.desc);
        ui.label(format!(
            "Дрес-код: {}+ #{} (у тебе: {}) — {}",
            party.dress_code_count,
            party.dress_code_tag,
            tag_cnt,
            if dress_ok { "ВИКОНАНО (+35% до стилю!)" } else { "ще не виконано" }
        ));
        ui.add_space(8.0);

        egui::Frame::group(ui.style()).show(ui, |ui| {
            ui.label(RichText::new(format!("Прогрес: {}/3 • Суперниця: {} ({})", prog.wins, rival.name, rival.title)).strong().size(15.0));
            ui.small(format!("Її параметри: Стиль {} • Шафа {} • Подружки {}", rival.style, rival.wardrobe, rival.friends));
            ui.add_space(6.0);
            if ui.add_enabled(
                self.state.level >= party.unlock_level,
                egui::Button::new(RichText::new(format!("Битва стилю (-{} Чарівності)", party.charm_cost)).strong()),
            ).clicked() {
                match self.state.run_style_battle(party) {
                    Ok(report) => {
                        if report.party_completed {
                            self.show_toast(format!("Вечірку «{}» підкорено! +{} монет та VIP-карта!", party.name, party.reward_coins));
                        } else if report.player_won {
                            self.show_toast(format!("Перемога! Суперниця: {}", report.rival_name));
                        } else {
                            self.show_toast("Поразка! Онови гардероб або запроси подружок.");
                        }
                        self.last_battle = Some(report);
                    }
                    Err(e) => self.show_toast(e),
                }
            }

            if let Some(rep) = &self.last_battle {
                ui.separator();
                ui.label(RichText::new(if rep.player_won { "ПЕРЕМОГА!" } else { "ПОРАЗКА" }).strong().color(if rep.player_won { Color32::from_rgb(32, 201, 151) } else { Color32::from_rgb(250, 82, 82) }));
                for (lbl, pv, rv, won) in rep.rounds {
                    ui.label(format!("{}: Ти {} vs {} {} {}", lbl, pv, rep.rival_name, rv, if won { "[+]" } else { "[-]" }));
                }
            }
        });

        ui.add_space(12.0);
        ui.label(RichText::new("Обери вечірку:").strong());
        for (i, p) in PARTIES.iter().enumerate() {
            let locked = self.state.level < p.unlock_level;
            let text = if locked {
                format!("{} (Рівень {})", p.name, p.unlock_level)
            } else {
                format!("{} • Дрес-код #{} • Нагорода {} мон.", p.name, p.dress_code_tag, p.reward_coins)
            };
            if ui.add_enabled(!locked, egui::SelectableLabel::new(self.selected_party_idx == i, text)).clicked() {
                self.selected_party_idx = i;
                self.last_battle = None;
            }
        }
    }

    fn ui_dating(&mut self, ui: &mut egui::Ui, pink: Color32) {
        if self.state.stats.battles_won < 1 {
            ui.heading(RichText::new("Побачення заблоковані").color(pink));
            ui.label("Спочатку виграй свою першу Битву стилю на вечірці!");
            if ui.button("Перейти до вечірок").clicked() {
                self.tab = Tab::Parties;
            }
            return;
        }

        ui.heading(RichText::new("Побачення та хлопці").color(pink));
        ui.small("Одягни річ улюбленого стилю хлопця, щоб отримувати x1.5 сердечок!");
        ui.add_space(8.0);

        for bf in BOYFRIENDS {
            let rel = self.state.boyfriends.get(bf.id).cloned().unwrap_or(state::Relationship { hearts: 0, level: 1 });
            let level = rel.level.max(1);
            let need = level * 100;
            egui::Frame::group(ui.style()).show(ui, |ui| {
                ui.horizontal(|ui| {
                    ui.vertical(|ui| {
                        ui.label(RichText::new(format!("{} — {}", bf.name, bf.role)).strong().size(15.0));
                        ui.small(format!("{} • Улюблений стиль: #{}", bf.bio, bf.favorite_tag));
                        ui.small(format!("Стосунки: Рів. {} ({}/{} сердечок)", level, rel.hearts, need));
                    });
                    ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                        if ui.button("Побачення (-3 Чар.)").clicked() {
                            match self.state.flirt_or_date(bf, true) {
                                Ok(m) => self.show_toast(m),
                                Err(e) => self.show_toast(e),
                            }
                        }
                        if ui.button("Флірт (-1 Чар.)").clicked() {
                            match self.state.flirt_or_date(bf, false) {
                                Ok(m) => self.show_toast(m),
                                Err(e) => self.show_toast(e),
                            }
                        }
                    });
                });
            });
        }
    }

    fn ui_social(&mut self, ui: &mut egui::Ui, pink: Color32) {
        ui.heading(RichText::new("Команда подружок").color(pink));
        for f in AI_FRIENDS {
            let owned = self.state.friends.iter().any(|x| x == f.id);
            let locked = self.state.level < f.unlock_level;
            egui::Frame::group(ui.style()).show(ui, |ui| {
                ui.horizontal(|ui| {
                    ui.vertical(|ui| {
                        ui.label(RichText::new(format!("{} ({})", f.name, f.city)).strong());
                        ui.small(format!("+{} до Подружок у битвах стилю", f.style_bonus));
                    });
                    ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                        if owned {
                            ui.label("У команді ✓");
                        } else if locked {
                            ui.label(format!("Рів. {}", f.unlock_level));
                        } else if ui.button(format!("Запросити ({} мон.)", f.cost_coins)).clicked() {
                            if self.state.coins >= f.cost_coins {
                                self.state.coins -= f.cost_coins;
                                self.state.friends.push(f.id.to_string());
                                self.state.gain_xp(20);
                                self.show_toast(format!("{} тепер твоя подружка!", f.name));
                            } else {
                                self.show_toast("Недостатньо монет!");
                            }
                        }
                    });
                });
            });
        }

        ui.add_space(12.0);
        ui.heading(RichText::new("Рейтинг слави").color(pink));
        let mut board: Vec<(String, u32, u32, bool)> = LEADERBOARD_NPCS
            .iter()
            .map(|&(n, _, f, l)| (n.to_string(), f, l, false))
            .collect();
        board.push((format!("{} (Ти)", self.state.player_name), self.state.fame, self.state.level, true));
        board.sort_by(|a, b| b.1.cmp(&a.1));

        for (idx, (name, fame, lvl, is_me)) in board.iter().enumerate() {
            let line = format!("#{} {} (Рів. {}) — Слава: {}", idx + 1, name, lvl, fame);
            ui.label(if *is_me { RichText::new(line).strong().color(pink) } else { RichText::new(line) });
        }
    }
}

fn main() -> eframe::Result<()> {
    let options = eframe::NativeOptions {
        viewport: egui::ViewportBuilder::default()
            .with_inner_size([1160.0, 740.0])
            .with_min_inner_size([920.0, 620.0])
            .with_title("Модниці: Новий сезон — ПК Версія (Rust)"),
        ..Default::default()
    };
    eframe::run_native(
        "Модниці: Новий сезон — ПК Версія (Rust)",
        options,
        Box::new(|cc| Ok(Box::new(ModniciApp::new(cc)))),
    )
}
