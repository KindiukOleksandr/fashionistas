# Модниці: Новий сезон — ПК Версія (`F:\AI\fashionistas`)

У цьому архіві дві повноцінні однокористувацькі ПК-версії гри **«Модниці: Новий сезон»** (без Flash/Ruffle, без лагів, з автозбереженням):

## 1. Нативна Rust-версія (`modnici-rust`) — 144 FPS, без браузера
Потребує встановленого [Rust](https://rustup.rs/).
```powershell
cd F:\AI\fashionistas\modnici-rust
cargo run --release
```
Готовий `.exe` з’явиться у `F:\AI\fashionistas\modnici-rust\target\release\modnici-rust.exe`.
Збереження гри автоматично створюється поруч у `modnici_save.json`.

## 2. React + Vite версія (`modnici-pc`) — багатий UI + SVG-лялька
Потребує [Node.js](https://nodejs.org/).
```powershell
cd F:\AI\fashionistas\modnici-pc
npm install
npm run dev
```
Відкриється у браузері за адресою `http://localhost:5173`. Збереження автоматичне (`localStorage`) + кнопка **«ПК-сейв»** для експорту/імпорту `.json`.
