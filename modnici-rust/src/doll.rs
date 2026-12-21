use crate::data::*;
use crate::state::GameState;
use eframe::egui::{self, Color32, Pos2, Rect, Rounding, Shape, Stroke, Vec2};

/// GPU-accelerated 2D vector Fashionista doll painted directly with egui::Painter (60-144 FPS!)
pub fn draw_doll_stage(
    ui: &mut egui::Ui,
    state: &GameState,
    preview_item: Option<&'static FashionItem>,
    city: &City,
) {
    let desired_size = Vec2::new(260.0, 360.0);
    let (rect, _resp) = ui.allocate_exact_size(desired_size, egui::Sense::hover());
    let p = ui.painter_at(rect);

    // Background sky gradient (multi-band vertical blend for smooth native rendering)
    let bands = 16;
    for i in 0..bands {
        let t = i as f32 / (bands - 1) as f32;
        let r = (city.sky_top[0] as f32 * (1.0 - t) + city.sky_bottom[0] as f32 * t) as u8;
        let g = (city.sky_top[1] as f32 * (1.0 - t) + city.sky_bottom[1] as f32 * t) as u8;
        let b = (city.sky_top[2] as f32 * (1.0 - t) + city.sky_bottom[2] as f32 * t) as u8;
        let y0 = rect.top() + rect.height() * (i as f32 / bands as f32);
        let y1 = rect.top() + rect.height() * ((i + 1) as f32 / bands as f32) + 1.0;
        p.rect_filled(
            Rect::from_min_max(Pos2::new(rect.left(), y0), Pos2::new(rect.right(), y1)),
            Rounding::ZERO,
            Color32::from_rgb(r, g, b),
        );
    }

    // Sparkle stars
    for (sx, sy, sr) in [(0.15, 0.12, 2.0), (0.84, 0.16, 2.5), (0.76, 0.08, 1.5), (0.22, 0.28, 1.8)] {
        p.circle_filled(
            Pos2::new(rect.left() + rect.width() * sx, rect.top() + rect.height() * sy),
            sr,
            Color32::from_rgba_unmultiplied(255, 255, 255, 190),
        );
    }

    // City skyline silhouette at bottom
    let skyline_col = Color32::from_rgba_unmultiplied(35, 6, 22, 115);
    let buildings = [
        (0.0, 0.72, 0.14),
        (0.14, 0.62, 0.15),
        (0.29, 0.76, 0.12),
        (0.41, 0.58, 0.16),
        (0.57, 0.68, 0.15),
        (0.72, 0.60, 0.14),
        (0.86, 0.70, 0.14),
    ];
    for (bx, by, bw) in buildings {
        p.rect_filled(
            Rect::from_min_max(
                Pos2::new(rect.left() + rect.width() * bx, rect.top() + rect.height() * by),
                Pos2::new(rect.left() + rect.width() * (bx + bw), rect.bottom()),
            ),
            Rounding::ZERO,
            skyline_col,
        );
    }

    // Coordinate helper (200x390 virtual canvas mapped into rect)
    let scale = (rect.width() / 200.0).min(rect.height() / 390.0);
    let ox = rect.center().x - 100.0 * scale;
    let oy = rect.top() + 10.0;
    let pt = |x: f32, y: f32| Pos2::new(ox + x * scale, oy + y * scale);
    let poly = |pts: &[(f32, f32)], fill: Color32, stroke: Stroke| {
        let v = pts.iter().map(|&(x, y)| pt(x, y)).collect();
        p.add(Shape::convex_polygon(v, fill, stroke));
    };

    // Resolve appearance colors
    let skin = SKIN_TONES.iter().find(|s| s.id == state.appearance.skin_tone).unwrap_or(&SKIN_TONES[1]);
    let hair = HAIR_COLORS.iter().find(|h| h.id == state.appearance.hair_color).unwrap_or(&HAIR_COLORS[0]);
    let eye = EYE_COLORS.iter().find(|e| e.id == state.appearance.eye_color).unwrap_or(&EYE_COLORS[0]);
    let lip = LIP_COLORS.iter().find(|l| l.id == state.appearance.lip_color).unwrap_or(&LIP_COLORS[0]);

    let skin_c = Color32::from_rgb(skin.rgb[0], skin.rgb[1], skin.rgb[2]);
    let skin_s = Color32::from_rgb(skin.shadow[0], skin.shadow[1], skin.shadow[2]);
    let hair_c = Color32::from_rgb(hair.rgb[0], hair.rgb[1], hair.rgb[2]);
    let hair_s = Color32::from_rgb(hair.shadow[0], hair.shadow[1], hair.shadow[2]);
    let eye_c = Color32::from_rgb(eye.rgb[0], eye.rgb[1], eye.rgb[2]);
    let lip_c = Color32::from_rgb(lip.rgb[0], lip.rgb[1], lip.rgb[2]);

    // Merge preview item over equipped
    let mut dress = state.equipped.dress.as_deref().and_then(find_item);
    let mut top = state.equipped.top.as_deref().and_then(find_item);
    let mut bottom = state.equipped.bottom.as_deref().and_then(find_item);
    let mut shoes = state.equipped.shoes.as_deref().and_then(find_item);
    let mut bag = state.equipped.bag.as_deref().and_then(find_item);
    let mut acc = state.equipped.accessory.as_deref().and_then(find_item);

    if let Some(pv) = preview_item {
        match pv.category {
            Category::Dress => { dress = Some(pv); top = None; bottom = None; }
            Category::Top => { dress = None; top = Some(pv); }
            Category::Bottom => { dress = None; bottom = Some(pv); }
            Category::Shoes => shoes = Some(pv),
            Category::Bag => bag = Some(pv),
            Category::Accessory => acc = Some(pv),
        }
    }

    // Spotlight on floor
    p.circle_filled(pt(100.0, 368.0), 42.0 * scale, Color32::from_rgba_unmultiplied(255, 255, 255, 55));

    // Back hair
    match state.appearance.hair_style.as_str() {
        "bob" => poly(&[(68.0, 58.0), (132.0, 58.0), (126.0, 122.0), (74.0, 122.0)], hair_s, Stroke::NONE),
        "bun" => {
            p.circle_filled(pt(100.0, 26.0), 18.0 * scale, hair_c);
            p.rect_filled(Rect::from_min_max(pt(85.0, 35.0), pt(115.0, 41.0)), Rounding::same(4.0), Color32::from_rgb(255, 92, 168));
        }
        "ponytail" => poly(&[(114.0, 44.0), (146.0, 86.0), (138.0, 170.0), (120.0, 118.0)], hair_c, Stroke::NONE),
        "curls" => {
            for (cx, cy) in [(68.0, 96.0), (132.0, 96.0), (64.0, 132.0), (136.0, 132.0), (70.0, 164.0), (130.0, 164.0)] {
                p.circle_filled(pt(cx, cy), 17.0 * scale, hair_s);
            }
            p.rect_filled(Rect::from_min_max(pt(70.0, 62.0), pt(130.0, 175.0)), Rounding::same(16.0), hair_s);
        }
        _ => poly(&[(68.0, 58.0), (132.0, 58.0), (138.0, 186.0), (62.0, 186.0)], hair_s, Stroke::NONE),
    }

    // Neck
    p.rect_filled(Rect::from_min_max(pt(93.0, 100.0), pt(107.0, 128.0)), Rounding::same(4.0), skin_s);

    // Arms & Legs
    p.line_segment([pt(80.0, 132.0), pt(64.0, 208.0)], Stroke::new(9.5 * scale, skin_c));
    p.line_segment([pt(120.0, 132.0), pt(137.0, 204.0)], Stroke::new(9.5 * scale, skin_c));
    p.line_segment([pt(90.0, 220.0), pt(89.0, 356.0)], Stroke::new(12.5 * scale, skin_c));
    p.line_segment([pt(110.0, 220.0), pt(111.0, 356.0)], Stroke::new(12.5 * scale, skin_c));

    // Torso
    poly(&[(80.0, 128.0), (120.0, 128.0), (120.0, 224.0), (80.0, 224.0)], skin_c, Stroke::NONE);

    // Shoes
    if let Some(sh) = shoes {
        let sc = sh.color32();
        let sa = sh.accent32();
        match sh.variant {
            ItemVariant::Boots => {
                p.rect_filled(Rect::from_min_max(pt(82.0, 318.0), pt(96.0, 368.0)), Rounding::same(3.0), sc);
                p.rect_filled(Rect::from_min_max(pt(104.0, 318.0), pt(118.0, 368.0)), Rounding::same(3.0), sc);
            }
            ItemVariant::Heels => {
                p.rect_filled(Rect::from_min_max(pt(82.0, 346.0), pt(96.0, 368.0)), Rounding::same(2.0), sc);
                p.rect_filled(Rect::from_min_max(pt(104.0, 346.0), pt(118.0, 368.0)), Rounding::same(2.0), sc);
                p.line_segment([pt(82.0, 354.0), pt(96.0, 354.0)], Stroke::new(2.5 * scale, sa));
                p.line_segment([pt(104.0, 354.0), pt(118.0, 354.0)], Stroke::new(2.5 * scale, sa));
            }
            _ => {
                p.circle_filled(pt(89.0, 362.0), 8.0 * scale, sc);
                p.circle_filled(pt(111.0, 362.0), 8.0 * scale, sc);
            }
        }
    }

    // Dress OR Bottom + Top
    if let Some(dr) = dress {
        let dc = dr.color32();
        let da = dr.accent32();
        match dr.variant {
            ItemVariant::Gown => {
                poly(&[(82.0, 130.0), (118.0, 130.0), (120.0, 192.0), (144.0, 352.0), (56.0, 352.0), (80.0, 192.0)], dc, Stroke::new(1.0, da));
            }
            ItemVariant::ALineDress => {
                poly(&[(83.0, 130.0), (117.0, 130.0), (138.0, 274.0), (62.0, 274.0)], dc, Stroke::new(1.0, da));
            }
            ItemVariant::BodyconDress => {
                poly(&[(82.0, 132.0), (118.0, 132.0), (120.0, 266.0), (80.0, 266.0)], dc, Stroke::new(1.2, da));
            }
            _ => {
                poly(&[(83.0, 130.0), (117.0, 130.0), (132.0, 254.0), (68.0, 254.0)], dc, Stroke::new(1.2, da));
            }
        }
        p.rect_filled(Rect::from_min_max(pt(80.0, 188.0), pt(120.0, 195.0)), Rounding::same(2.0), da);
    } else {
        if let Some(bot) = bottom {
            let bc = bot.color32();
            let ba = bot.accent32();
            match bot.variant {
                ItemVariant::Skirt => poly(&[(81.0, 196.0), (119.0, 196.0), (133.0, 264.0), (67.0, 264.0)], bc, Stroke::new(1.0, ba)),
                ItemVariant::Shorts => poly(&[(80.0, 196.0), (120.0, 196.0), (124.0, 236.0), (76.0, 236.0)], bc, Stroke::new(1.0, ba)),
                _ => {
                    p.rect_filled(Rect::from_min_max(pt(80.0, 196.0), pt(120.0, 234.0)), Rounding::ZERO, bc);
                    p.rect_filled(Rect::from_min_max(pt(82.0, 230.0), pt(96.0, 346.0)), Rounding::ZERO, bc);
                    p.rect_filled(Rect::from_min_max(pt(104.0, 230.0), pt(118.0, 346.0)), Rounding::ZERO, bc);
                }
            }
        }
        if let Some(tp) = top {
            let tc = tp.color32();
            let ta = tp.accent32();
            let bottom_y = if tp.variant == ItemVariant::Crop { 174.0 } else { 198.0 };
            poly(&[(80.0, 128.0), (120.0, 128.0), (120.0, bottom_y), (80.0, bottom_y)], tc, Stroke::new(1.2, ta));
            if tp.variant == ItemVariant::Jacket || tp.variant == ItemVariant::Blouse {
                p.line_segment([pt(79.0, 132.0), pt(65.0, 180.0)], Stroke::new(9.5 * scale, tc));
                p.line_segment([pt(121.0, 132.0), pt(135.0, 180.0)], Stroke::new(9.5 * scale, tc));
            }
        }
    }

    // Bag
    if let Some(bg) = bag {
        let bc = bg.color32();
        let ba = bg.accent32();
        p.rect_filled(Rect::from_min_max(pt(130.0, 198.0), pt(158.0, 224.0)), Rounding::same(4.0), bc);
        p.rect_stroke(Rect::from_min_max(pt(130.0, 198.0), pt(158.0, 224.0)), Rounding::same(4.0), Stroke::new(1.5, ba));
    }

    // Head
    p.circle_filled(pt(100.0, 76.0), 25.0 * scale, skin_c);

    // Eyes
    p.circle_filled(pt(90.0, 74.0), 4.5 * scale, Color32::WHITE);
    p.circle_filled(pt(110.0, 74.0), 4.5 * scale, Color32::WHITE);
    p.circle_filled(pt(90.0, 74.0), 2.8 * scale, eye_c);
    p.circle_filled(pt(110.0, 74.0), 2.8 * scale, eye_c);

    // Lips
    p.rect_filled(Rect::from_min_max(pt(93.0, 89.0), pt(107.0, 94.0)), Rounding::same(3.0), lip_c);

    // Front hair crown
    poly(&[(73.0, 68.0), (84.0, 48.0), (116.0, 48.0), (127.0, 68.0), (100.0, 56.0)], hair_c, Stroke::NONE);

    // Accessories
    if let Some(ac) = acc {
        let ac_c = ac.color32();
        let ac_a = ac.accent32();
        match ac.variant {
            ItemVariant::Sunglasses => {
                p.rect_filled(Rect::from_min_max(pt(80.0, 69.0), pt(97.0, 80.0)), Rounding::same(3.0), ac_c);
                p.rect_filled(Rect::from_min_max(pt(103.0, 69.0), pt(120.0, 80.0)), Rounding::same(3.0), ac_c);
                p.line_segment([pt(97.0, 74.0), pt(103.0, 74.0)], Stroke::new(2.0, ac_a));
            }
            ItemVariant::Tiara => {
                poly(&[(81.0, 48.0), (90.0, 34.0), (100.0, 28.0), (110.0, 34.0), (119.0, 48.0)], ac_c, Stroke::new(1.2, ac_a));
            }
            _ => {
                p.line_segment([pt(87.0, 122.0), pt(100.0, 129.0)], Stroke::new(3.0 * scale, ac_c));
                p.line_segment([pt(100.0, 129.0), pt(113.0, 122.0)], Stroke::new(3.0 * scale, ac_c));
                p.circle_filled(pt(100.0, 129.0), 3.5 * scale, ac_a);
            }
        }
    }

    // Border frame
    p.rect_stroke(rect, Rounding::same(16.0), Stroke::new(1.5, Color32::from_rgba_unmultiplied(255, 255, 255, 70)));
}
