<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BurningMana Dex — MTG Cloud Vault, Binder &amp; Community</title>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <style>
    :root {
      --bg-obsidian: #09090b;
      --bg-surface: #121216;
      --bg-card: #18181f;
      --bg-input: #0e0e12;
      --border: #272732;
      --border-hover: #3f3f50;
      --text-main: #f4f4f5;
      --text-muted: #a1a1aa;
      --text-dim: #71717a;
      --neon: #99FFCC;
      --neon-bg: rgba(153, 255, 204, 0.12);
      --neon-border: rgba(153, 255, 204, 0.35);
      --mana: #f97316;
      --mtg: #c084fc;
      --mtg-bg: rgba(168, 85, 247, 0.16);
      --mtg-border: rgba(168, 85, 247, 0.42);
      --danger: #fb7185;
      --emerald: #34d399;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg-obsidian);
      color: var(--text-main);
      font-family: var(--font-sans);
      line-height: 1.45;
      min-height: 100vh;
      padding-bottom: 76px;
    }

    button, input, select, textarea { font-family: inherit; color: inherit; }
    button { cursor: pointer; border: none; background: none; }

    .hidden { display: none !important; }
    .mono { font-family: var(--font-mono); }

    /* Auth Screen */
    .auth-screen {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: radial-gradient(circle at 50% 15%, rgba(153, 255, 204, 0.08), transparent 45%), var(--bg-obsidian);
    }
    .auth-card {
      width: 100%;
      max-width: 420px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 22px;
      padding: 28px 24px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.75);
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .auth-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      background: var(--bg-input);
      border: 1px solid var(--border);
      border-radius: 11px;
      padding: 4px;
      gap: 4px;
    }
    .auth-tab {
      padding: 8px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 700;
      color: var(--text-muted);
    }
    .auth-tab.active {
      background: #272732;
      color: var(--neon);
    }
    .auth-msg {
      font-size: 12px;
      padding: 9px 12px;
      border-radius: 10px;
      background: rgba(251, 113, 133, 0.12);
      border: 1px solid rgba(251, 113, 133, 0.35);
      color: var(--danger);
    }
    .auth-msg.ok {
      background: var(--neon-bg);
      border-color: var(--neon-border);
      color: var(--neon);
    }

    /* Header */
    header {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(9, 9, 11, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
    }
    .header-inner {
      max-width: 1320px;
      margin: 0 auto;
      padding: 0 20px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand-logo {
      width: 38px; height: 38px; border-radius: 11px;
      background: linear-gradient(135deg, #f97316, #f59e0b, #34d399);
      padding: 1.5px; display: flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 16px rgba(249, 115, 22, 0.25);
    }
    .brand-logo-inner {
      width: 100%; height: 100%; background: var(--bg-obsidian);
      border-radius: 9.5px; display: flex; align-items: center; justify-content: center;
    }
    .brand-title { font-size: 17px; font-weight: 800; letter-spacing: -0.02em; display: flex; align-items: center; gap: 8px; }
    .brand-title span.accent { color: var(--neon); }
    .live-pill {
      font-size: 10px; font-family: var(--font-mono); text-transform: uppercase;
      padding: 2px 6px; border-radius: 5px; background: var(--neon-bg);
      color: var(--neon); border: 1px solid var(--neon-border);
    }
    .brand-sub { font-size: 11px; color: var(--text-muted); }

    .nav-tabs {
      display: flex; background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 4px; gap: 4px;
    }
    .nav-btn { padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 600; color: var(--text-muted); transition: 0.18s; display: inline-flex; align-items: center; gap: 5px; }
    .nav-btn:hover { color: var(--text-main); }
    .nav-btn.active { background: #272732; color: #fff; }
    .nav-badge-drop {
      background: var(--emerald); color: #09090b; font-family: var(--font-mono);
      font-size: 9.5px; font-weight: 800; padding: 1px 5px; border-radius: 999px;
    }

    .header-actions { display: flex; align-items: center; gap: 8px; }

    .btn-primary {
      padding: 8px 14px; border-radius: 10px;
      background: linear-gradient(90deg, #f97316, #f59e0b);
      color: #09090b; font-size: 12px; font-weight: 800;
      box-shadow: 0 4px 16px rgba(249, 115, 22, 0.25); transition: 0.18s;
    }
    .btn-primary:hover { filter: brightness(1.08); }

    /* Game Switcher (Magic | Pokémon) */
    .game-switcher {
      display: inline-flex;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 3px;
      gap: 4px;
    }
    .game-switch-btn {
      padding: 6px 13px;
      border-radius: 9px;
      font-size: 12px;
      font-weight: 800;
      color: var(--text-muted);
      transition: 0.18s;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .game-switch-btn:hover { color: var(--text-main); }
    .game-switch-btn.active-mtg {
      background: linear-gradient(90deg, #f97316, #f59e0b);
      color: #09090b;
      box-shadow: 0 3px 12px rgba(249, 115, 22, 0.3);
    }
    .game-switch-btn.active-pkmn {
      background: linear-gradient(90deg, #facc15, #eab308);
      color: #09090b;
      box-shadow: 0 3px 12px rgba(250, 204, 21, 0.3);
    }
    
    .btn-secondary {
      padding: 7px 12px; border-radius: 10px; background: #22222b;
      border: 1px solid #32323f; font-size: 12px; font-weight: 600;
      color: var(--text-main); transition: 0.18s;
    }
    .btn-secondary:hover { background: #2c2c38; }
    .btn-secondary:disabled { opacity: 0.35; cursor: not-allowed; }
    .btn-secondary.active-filter {
      background: var(--neon-bg);
      color: var(--neon);
      border-color: var(--neon-border);
    }

    .btn-neon {
      padding: 7px 13px; border-radius: 10px; background: var(--neon);
      color: #09090b; font-size: 12px; font-weight: 800; transition: 0.18s;
    }
    .btn-neon:hover { opacity: 0.9; }

    main {
      max-width: 1320px; margin: 0 auto; padding: 20px;
      display: flex; flex-direction: column; gap: 20px;
    }

    /* Game Vault Hubs */
    .game-hubs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .hub-card {
      text-align: left; background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 18px; padding: 18px; transition: 0.2s;
      display: flex; flex-direction: column; gap: 12px; opacity: 0.85;
    }
    .hub-card:hover { border-color: var(--border-hover); opacity: 1; }
    .hub-card.active { background: var(--bg-card); opacity: 1; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45); }
    .hub-card.active.mtg { border-color: var(--mtg); box-shadow: 0 0 0 1px var(--mtg), 0 12px 28px rgba(168, 85, 247, 0.12); }

    .hub-top { display: flex; align-items: center; justify-content: space-between; width: 100%; }
    .hub-title-wrap { display: flex; align-items: center; gap: 8px; }
    .hub-title { font-size: 16px; font-weight: 800; color: #fff; }
    .badge-game { font-family: var(--font-mono); font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 6px; text-transform: uppercase; }
    .badge-mtg { background: var(--mtg-bg); color: var(--mtg); border: 1px solid var(--mtg-border); }

    .active-tag { font-family: var(--font-mono); font-size: 10px; padding: 2px 8px; border-radius: 999px; background: var(--neon-bg); color: var(--neon); border: 1px solid var(--neon-border); }
    .hub-mid { display: flex; align-items: baseline; justify-content: space-between; width: 100%; }
    .hub-value { font-family: var(--font-mono); font-size: 24px; font-weight: 800; color: #fff; }
    .pos { color: var(--emerald); }
    .neg { color: var(--danger); }
    .hub-bot { width: 100%; padding-top: 10px; border-top: 1px solid rgba(39, 39, 50, 0.7); display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 11px; color: var(--text-muted); }

    /* Active Workspace Box */
    .workspace-box { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px; padding: 18px; display: flex; flex-direction: column; gap: 16px; }
    .workspace-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border); }
    .ws-left { display: flex; align-items: center; gap: 12px; }
    .ws-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-family: var(--font-mono); font-size: 13px; font-weight: 800; }
    .ws-title { font-size: 18px; font-weight: 800; display: flex; align-items: center; gap: 8px; }
    .ws-sub { font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); margin-top: 2px; }
    .ws-actions { display: flex; flex-wrap: wrap; gap: 8px; }

    /* Filter Bar */
    .filter-bar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; }
    .input-dark, .select-dark { background: var(--bg-input); border: 1px solid var(--border); border-radius: 10px; padding: 8px 12px; font-size: 12px; color: var(--text-main); outline: none; }
    .input-dark:focus, .select-dark:focus { border-color: var(--neon); }
    .search-grow { flex: 1; min-width: 190px; }
    .filter-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .toggle-group { display: flex; background: var(--bg-input); border: 1px solid var(--border); border-radius: 10px; padding: 3px; }
    .toggle-opt { padding: 5px 11px; border-radius: 7px; font-size: 12px; font-weight: 600; color: var(--text-muted); }
    .toggle-opt.active { background: #272732; color: #fff; }

    /* Wish List Pills Bar */
    .wishlist-tabs-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding-bottom: 4px;
    }
    .wl-pill {
      padding: 6px 13px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 700;
      background: var(--bg-input);
      border: 1px solid var(--border);
      color: var(--text-muted);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: 0.16s;
    }
    .wl-pill:hover { border-color: var(--border-hover); color: #fff; }
    .wl-pill.active {
      background: var(--neon-bg);
      color: var(--neon);
      border-color: var(--neon-border);
    }
    .wl-pill-count {
      font-family: var(--font-mono);
      font-size: 10px;
      padding: 1px 6px;
      border-radius: 999px;
      background: rgba(255,255,255,0.08);
    }

    /* Collection Horizontal Row vs Expanded Grid */
    .cards-horizontal-row {
      display: flex;
      gap: 14px;
      overflow-x: auto;
      padding: 4px 2px 12px 2px;
      scroll-behavior: smooth;
      scrollbar-width: thin;
      scrollbar-color: #3f3f50 var(--bg-input);
    }
    .cards-horizontal-row::-webkit-scrollbar { height: 7px; }
    .cards-horizontal-row::-webkit-scrollbar-track { background: var(--bg-input); border-radius: 999px; }
    .cards-horizontal-row::-webkit-scrollbar-thumb { background: #32323f; border-radius: 999px; }
    .cards-horizontal-row::-webkit-scrollbar-thumb:hover { background: var(--neon); }
    .cards-horizontal-row .tcg-card {
      flex: 0 0 205px;
      width: 205px;
    }

    .cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(195px, 1fr)); gap: 14px; }
    .tcg-card {
      text-align: left; background: var(--bg-card); border: 1px solid var(--border);
      border-radius: 15px; padding: 10px; display: flex; flex-direction: column;
      justify-content: space-between; transition: 0.2s; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
      cursor: pointer;
    }
    .tcg-card:hover { border-color: var(--neon-border); transform: translateY(-2px); }
    .card-art-wrap { position: relative; width: 100%; aspect-ratio: 2.5 / 3.5; border-radius: 10px; overflow: hidden; background: var(--bg-obsidian); }
    .card-art-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.3s ease; }
    .tcg-card:hover .card-art-wrap img { transform: scale(1.03); }

    .foil-shimmer::after {
      content: ""; position: absolute; inset: -100%;
      background: linear-gradient(115deg, transparent 32%, rgba(153, 255, 204, 0.16) 46%, rgba(249, 115, 22, 0.16) 50%, rgba(192, 132, 252, 0.16) 54%, transparent 68%);
      transform: translateX(-60%) rotate(15deg); transition: transform 0.65s ease; pointer-events: none;
    }
    .tcg-card:hover .foil-shimmer::after { transform: translateX(60%) rotate(15deg); }

    /* Language Flag Pill on Card Preview */
    .lang-flag-pill {
      position: absolute;
      top: 7px;
      left: 7px;
      background: rgba(9, 9, 11, 0.88);
      border: 1px solid rgba(255, 255, 255, 0.16);
      padding: 3px 5px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.6);
      z-index: 2;
    }

    .qty-badge { position: absolute; top: 7px; right: 7px; background: rgba(9, 9, 11, 0.88); border: 1px solid rgba(255, 255, 255, 0.14); padding: 2px 7px; border-radius: 7px; font-family: var(--font-mono); font-size: 11px; font-weight: 700; z-index: 2; }
    .drop-badge {
      position: absolute; top: 7px; left: 7px;
      background: rgba(6, 78, 59, 0.94); border: 1px solid rgba(52, 211, 153, 0.55);
      color: var(--emerald); padding: 2px 7px; border-radius: 7px;
      font-family: var(--font-mono); font-size: 10px; font-weight: 800;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
    }
    .card-bottom-tags { position: absolute; bottom: 7px; left: 7px; right: 7px; display: flex; justify-content: space-between; gap: 4px; }
    .mini-tag { background: rgba(9, 9, 11, 0.86); border: 1px solid rgba(255, 255, 255, 0.1); padding: 1px 6px; border-radius: 5px; font-family: var(--font-mono); font-size: 10px; color: #e4e4e7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .mini-tag.neon { color: var(--neon); border-color: var(--neon-border); flex-shrink: 0; }

    /* Official TCG Rarity Color Badges */
    .rarity-badge {
      font-family: var(--font-mono);
      font-size: 10.5px;
      font-weight: 800;
      padding: 3px 9px;
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .rar-mtg-common { background: rgba(24, 24, 27, 0.95); color: #e4e4e7; border: 1px solid #52525b; }
    .rar-mtg-uncommon { background: rgba(148, 163, 184, 0.18); color: #cbd5e1; border: 1px solid #94a3b8; }
    .rar-mtg-rare { background: rgba(234, 179, 8, 0.18); color: #facc15; border: 1px solid #eab308; }
    .rar-mtg-mythic { background: rgba(249, 115, 22, 0.22); color: #fb923c; border: 1px solid #f97316; box-shadow: 0 0 12px rgba(249, 115, 22, 0.25); }
    .rar-mtg-special { background: rgba(168, 85, 247, 0.22); color: #d8b4fe; border: 1px solid #c084fc; }

    .card-meta { margin-top: 10px; }
    .card-name { font-size: 13px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .card-set { font-size: 11px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .card-alloc-row { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; min-height: 18px; }
    .alloc-pill {
      font-family: var(--font-mono);
      font-size: 9.5px;
      padding: 1px 6px;
      border-radius: 5px;
      background: rgba(153, 255, 204, 0.1);
      color: var(--neon);
      border: 1px solid rgba(153, 255, 204, 0.25);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .alloc-pill.deck {
      background: rgba(192, 132, 252, 0.14);
      color: var(--mtg);
      border-color: rgba(192, 132, 252, 0.35);
    }
    .alloc-pill.trade {
      background: rgba(249, 115, 22, 0.16);
      color: #fb923c;
      border-color: rgba(249, 115, 22, 0.42);
    }
    .alloc-pill.loose {
      background: rgba(113, 113, 122, 0.15);
      color: var(--text-dim);
      border-color: rgba(113, 113, 122, 0.3);
    }

    .card-footer { margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(39, 39, 50, 0.75); display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    .card-price { font-family: var(--font-mono); font-size: 13px; font-weight: 800; color: var(--neon); }

    .quick-qty-bar {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: var(--bg-input);
      border: 1px solid var(--border);
      border-radius: 7px;
      padding: 2px 4px;
    }
    .quick-qty-btn {
      width: 18px;
      height: 18px;
      border-radius: 4px;
      background: #22222b;
      color: var(--text-main);
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .quick-qty-btn:hover { background: var(--neon); color: #09090b; }

    /* Progress bar */
    .match-bar-track {
      width: 100%; height: 6px; border-radius: 999px;
      background: var(--bg-input); border: 1px solid var(--border); overflow: hidden; margin-top: 8px;
    }
    .match-bar-fill {
      height: 100%; background: linear-gradient(90deg, var(--emerald), var(--neon));
      border-radius: 999px; transition: width 0.3s ease;
    }

    /* ==================== COMMUNITY HUB ==================== */
    .community-match-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    @media (max-width: 900px) { .community-match-grid { grid-template-columns: 1fr; } }
    .match-panel {
      background: var(--bg-card); border: 1px solid var(--border); border-radius: 15px;
      padding: 15px; display: flex; flex-direction: column; gap: 10px;
    }
    .match-row {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      background: var(--bg-input); border: 1px solid var(--border); border-radius: 10px;
      padding: 8px 10px;
    }
    .member-card {
      background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px;
      padding: 16px; display: flex; flex-direction: column; justify-content: space-between;
      gap: 12px; transition: 0.18s;
    }
    .member-card:hover { border-color: var(--neon-border); transform: translateY(-2px); }
    .member-avatar {
      width: 40px; height: 40px; border-radius: 11px;
      background: linear-gradient(135deg, var(--mtg-bg), var(--neon-bg));
      border: 1px solid var(--neon-border); color: var(--neon);
      font-family: var(--font-mono); font-weight: 800; font-size: 15px;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .switch-label {
      display: inline-flex; align-items: center; gap: 8px; font-size: 12px;
      color: var(--text-main); cursor: pointer; user-select: none;
    }
    .switch-label input[type="checkbox"] {
      width: 16px; height: 16px; accent-color: var(--neon); cursor: pointer;
    }

    /* ==================== MARKET INVENTORY & SALES HUB ==================== */
    .market-sub-tabs { display: flex; background: var(--bg-input); border: 1px solid var(--border); border-radius: 12px; padding: 4px; gap: 4px; }
    .market-sub-btn { padding: 7px 14px; border-radius: 8px; font-size: 12px; font-weight: 700; color: var(--text-muted); transition: 0.18s; }
    .market-sub-btn:hover { color: var(--text-main); }
    .market-sub-btn.active { background: #272732; color: var(--neon); }

    .market-sales-kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
    @media (max-width: 960px) { .market-sales-kpis { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 540px) { .market-sales-kpis { grid-template-columns: 1fr; } }

    .status-pill {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 2px 8px; border-radius: 999px;
      font-family: var(--font-mono); font-size: 10px; font-weight: 800; text-transform: uppercase;
    }
    .status-listed { background: var(--neon-bg); color: var(--neon); border: 1px solid var(--neon-border); }
    .status-reserved { background: rgba(250, 204, 21, 0.14); color: #facc15; border: 1px solid rgba(250, 204, 21, 0.38); }
    .status-sold { background: rgba(113, 113, 122, 0.18); color: var(--text-muted); border: 1px solid rgba(113, 113, 122, 0.35); }

    .mkt-action-btn {
      padding: 4px 8px; border-radius: 7px; background: #22222b; border: 1px solid #32323f;
      font-size: 11px; font-weight: 700; color: var(--text-main); transition: 0.15s;
    }
    .mkt-action-btn:hover { border-color: var(--neon); color: var(--neon); }
    .mkt-action-btn.del:hover { border-color: var(--danger); color: var(--danger); }

    /* Market KPI Grid & Quick Links */
    .market-kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
    .market-kpi-card {
      background: var(--bg-card); border: 1px solid var(--border); border-radius: 15px;
      padding: 16px; display: flex; flex-direction: column; gap: 6px;
    }
    .market-kpi-label { font-family: var(--font-mono); font-size: 10.5px; color: var(--text-muted); text-transform: uppercase; }
    .market-kpi-val { font-family: var(--font-mono); font-size: 22px; font-weight: 800; color: #fff; }
    .market-kpi-sub { font-size: 11px; color: var(--text-dim); }
    .market-links-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
    .market-link-card {
      background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px;
      padding: 14px 16px; text-decoration: none; display: flex; align-items: center;
      justify-content: space-between; gap: 10px; transition: 0.18s;
    }
    .market-link-card:hover { border-color: var(--neon-border); transform: translateY(-2px); }

    /* Ledger Table */
    .table-wrap { overflow-x: auto; background: var(--bg-input); border: 1px solid var(--border); border-radius: 12px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: left; }
    th { padding: 11px 14px; border-bottom: 1px solid var(--border); color: var(--text-muted); font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; }
    td { padding: 10px 14px; border-bottom: 1px solid rgba(39, 39, 50, 0.55); }
    tr.clickable-row { cursor: pointer; }
    tr.clickable-row:hover { background: rgba(255, 255, 255, 0.03); }
    .td-card { display: flex; align-items: center; gap: 10px; font-weight: 700; }
    .td-thumb { width: 28px; height: 40px; border-radius: 4px; object-fit: cover; background: var(--bg-obsidian); }
    .text-right { text-align: right; }

    /* Grand Total Subtle Bar */
    .grand-bar {
      background: rgba(18, 18, 22, 0.7); border: 1px solid var(--border); border-radius: 14px;
      padding: 11px 16px; display: flex; flex-wrap: wrap; align-items: center;
      justify-content: space-between; gap: 10px; font-size: 12px; color: var(--text-muted);
    }
    .dot-live { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--neon); margin-right: 6px; }

    /* ==================== PHYSICAL BINDER SHELF & ALBUM COVER STYLES ==================== */
    .binder-toolbar { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px; padding: 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }

    .binder-album-card {
      position: relative;
      background: var(--bg-card);
      border: 1.5px solid var(--border);
      border-radius: 18px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .binder-album-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.75);
    }
    .binder-spine-strip {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 11px;
      z-index: 4;
      box-shadow: inset -2px 0 6px rgba(0,0,0,0.45);
    }
    .binder-cover-banner {
      position: relative;
      height: 150px;
      width: 100%;
      background-size: cover;
      background-position: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 12px 14px 12px 22px;
    }
    .binder-cover-banner::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(9, 9, 11, 0.45) 0%, rgba(9, 9, 11, 0.88) 100%);
      pointer-events: none;
    }
    .binder-cover-banner > * {
      position: relative;
      z-index: 2;
    }
    .binder-album-body {
      padding: 14px 14px 14px 22px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      flex: 1;
      justify-content: space-between;
    }

    /* Color Swatch Picker */
    .color-swatch-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .color-swatch-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: 2px solid rgba(255, 255, 255, 0.18);
      transition: transform 0.14s, border-color 0.14s;
    }
    .color-swatch-btn:hover { transform: scale(1.08); }
    .color-swatch-btn.selected {
      border-color: #ffffff;
      box-shadow: 0 0 0 2px var(--neon);
      transform: scale(1.1);
    }

    .binder-cover {
      background: radial-gradient(circle at 20% 20%, #1e1e27 0%, #101015 100%);
      border: 1.5px solid #2c2c38;
      border-radius: 24px;
      padding: 20px;
      box-shadow: 0 24px 55px rgba(0, 0, 0, 0.75);
    }
    .binder-reader-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 12px 16px;
      border-radius: 16px;
      background: var(--bg-input);
      border: 1px solid var(--border);
      margin-bottom: 16px;
      flex-wrap: wrap;
    }
    .binder-reader-thumb {
      width: 56px;
      height: 56px;
      border-radius: 10px;
      object-fit: cover;
      border: 1px solid rgba(255,255,255,0.16);
      flex-shrink: 0;
    }
    .page-controls { display: flex; align-items: center; gap: 8px; }
    .page-indicator { font-family: var(--font-mono); font-size: 12px; padding: 7px 12px; border-radius: 10px; background: var(--bg-obsidian); border: 1px solid var(--border); color: var(--neon); }
    .binder-spread { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; position: relative; }
    .binder-rings { position: absolute; left: 50%; top: 24px; bottom: 24px; transform: translateX(-50%); display: flex; flex-direction: column; justify-content: space-around; z-index: 15; pointer-events: none; }
    .ring-loop { width: 16px; height: 28px; border-radius: 999px; border: 2px solid #71717a; background: #121216; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.8); }
    .binder-page { background: linear-gradient(135deg, #131319 0%, #0c0c10 100%); border: 1px solid #262632; border-radius: 16px; padding: 14px; box-shadow: inset 0 0 28px rgba(0, 0, 0, 0.75); transition: transform 0.25s ease, opacity 0.22s ease; }
    .page-meta { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 11px; color: var(--text-dim); margin-bottom: 10px; }
    .pocket-grid { display: grid; gap: 9px; }
    .pocket-slot {
      position: relative;
      aspect-ratio: 2.5 / 3.5;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.65);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      transition: 0.18s;
    }
    .pocket-slot:hover { border-color: var(--neon-border); }
    .pocket-slot.swap-selected {
      border: 2px solid var(--neon) !important;
      box-shadow: 0 0 0 3px rgba(153, 255, 204, 0.28), inset 0 0 16px rgba(153, 255, 204, 0.2);
    }
    .pocket-slot img { width: 100%; height: 100%; object-fit: cover; border-radius: 8px; padding: 3px; }
    .pocket-price { position: absolute; bottom: 5px; right: 5px; background: rgba(9, 9, 11, 0.9); padding: 1px 5px; border-radius: 5px; font-family: var(--font-mono); font-size: 9px; font-weight: 700; color: var(--neon); }
    .pocket-actions-top {
      position: absolute;
      top: 5px;
      right: 5px;
      display: none;
      gap: 4px;
      z-index: 5;
    }
    .pocket-slot:hover .pocket-actions-top { display: flex; }
    .pocket-mini-btn {
      width: 21px;
      height: 21px;
      border-radius: 50%;
      color: #fff;
      font-size: 10px;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.75);
    }
    .pocket-mini-btn.swap { background: rgba(24, 24, 32, 0.94); border: 1px solid var(--neon-border); color: var(--neon); }
    .pocket-mini-btn.del { background: rgba(225, 29, 72, 0.92); }

    .binder-footer { margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--border); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .jump-pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .jump-pill { padding: 4px 10px; border-radius: 8px; font-family: var(--font-mono); font-size: 11px; background: var(--bg-input); border: 1px solid var(--border); color: var(--text-muted); }
    .jump-pill.active { background: var(--neon); color: #09090b; font-weight: 800; border-color: var(--neon); }

    /* Modals & Search Cards */
    .modal-backdrop { position: fixed; inset: 0; z-index: 50; background: rgba(0, 0, 0, 0.82); backdrop-filter: blur(5px); display: flex; align-items: center; justify-content: center; padding: 16px; }
    .modal-box { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 20px; width: 100%; max-width: 960px; max-height: 92vh; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 25px 60px rgba(0, 0, 0, 0.85); }
    .modal-box.sm { max-width: 480px; }
    .modal-box.md { max-width: 620px; }

    .modal-head { padding: 16px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .modal-body { padding: 18px 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }
    .search-controls { padding: 14px 20px; background: rgba(9, 9, 11, 0.55); border-bottom: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; }
    .search-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .search-subbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; padding-top: 6px; border-top: 1px solid rgba(39, 39, 50, 0.65); }

    .api-grid { padding: 16px 20px; overflow-y: auto; display: grid; grid-template-columns: repeat(auto-fill, minmax(165px, 1fr)); grid-auto-rows: max-content; align-items: start; gap: 12px; min-height: 340px; max-height: 62vh; }
    .standalone-search-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(185px, 1fr)); gap: 14px; min-height: 260px; }
    .api-item { position: relative; background: var(--bg-card); border: 1px solid var(--border); border-radius: 12px; padding: 8px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; overflow: hidden; transition: border-color 0.18s, transform 0.18s; }
    .api-item:hover { border-color: var(--neon-border); transform: translateY(-2px); }
    .api-item-art-wrap { position: relative; width: 100%; aspect-ratio: 2.5 / 3.5; border-radius: 8px; overflow: hidden; background: var(--bg-obsidian); flex-shrink: 0; }
    .api-item-art-wrap img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; display: block; }
    .api-hover-overlay { position: absolute; inset: 0; background: rgba(9, 9, 11, 0.86); backdrop-filter: blur(3px); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 10px; opacity: 0; pointer-events: none; transition: opacity 0.16s ease; }
    .api-item:hover .api-hover-overlay { opacity: 1; pointer-events: auto; }
    .api-hover-btn { width: 100%; padding: 8px 10px; border-radius: 8px; font-size: 11px; font-weight: 800; text-align: center; transition: transform 0.12s, filter 0.15s; }
    .api-hover-btn.col { background: var(--neon); color: #09090b; }
    .api-hover-btn.wish { background: #1f1f29; color: #facc15; border: 1px solid rgba(250, 204, 21, 0.45); }
    .api-hover-btn:hover { filter: brightness(1.08); transform: scale(1.02); }

    .form-group { display: flex; flex-direction: column; gap: 6px; font-size: 12px; }
    .form-group label { color: var(--text-muted); font-weight: 600; }
    .form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .grid-options { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .grid-choice { padding: 12px 8px; border-radius: 12px; background: var(--bg-input); border: 1px solid var(--border); text-align: center; }
    .grid-choice.selected { border-color: var(--neon); background: var(--neon-bg); }

    .detail-flex { display: flex; flex-wrap: wrap; gap: 18px; align-items: flex-start; }
    .detail-art {
      width: 220px;
      height: auto;
      aspect-ratio: 2.5 / 3.5;
      object-fit: contain;
      background: var(--bg-obsidian);
      border-radius: 12px;
      border: 1px solid var(--border);
      flex-shrink: 0;
    }
    .detail-info { flex: 1; min-width: 240px; display: flex; flex-direction: column; gap: 12px; }

    /* Custom Flag Dropdown */
    .flag-select-wrap { position: relative; width: 100%; }
    .flag-select-trigger {
      width: 100%; background: var(--bg-input); border: 1px solid var(--border); border-radius: 10px;
      padding: 8px 10px; font-size: 12px; color: var(--text-main);
      display: flex; align-items: center; justify-content: space-between; gap: 6px; text-align: left;
    }
    .flag-select-trigger:hover { border-color: var(--neon); }
    .flag-select-menu {
      position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 60;
      background: #16161d; border: 1px solid var(--border-hover); border-radius: 10px;
      box-shadow: 0 12px 28px rgba(0,0,0,0.85); padding: 4px; display: flex; flex-direction: column; gap: 2px;
    }
    .flag-opt-btn {
      width: 100%; padding: 6px 8px; border-radius: 7px; font-size: 12px;
      display: flex; align-items: center; gap: 8px; text-align: left; color: var(--text-main);
    }
    .flag-opt-btn:hover, .flag-opt-btn.selected { background: #272732; color: var(--neon); }
    .flag-svg { width: 18px; height: 13px; border-radius: 2px; flex-shrink: 0; box-shadow: 0 0 0 1px rgba(255,255,255,0.15); }

    .modal-mode-bar { display: flex; gap: 6px; background: var(--bg-input); padding: 4px; border-radius: 10px; border: 1px solid var(--border); }
    .modal-mode-btn { flex: 1; padding: 6px 10px; border-radius: 7px; font-size: 12px; font-weight: 700; color: var(--text-muted); }
    .modal-mode-btn.active { background: #272732; color: var(--neon); }

    .mobile-nav { display: none; position: fixed; bottom: 0; inset-x: 0; z-index: 40; background: rgba(9, 9, 11, 0.95); border-top: 1px solid var(--border); padding: 8px 4px; justify-content: space-around; overflow-x: auto; }

    @media (max-width: 900px) {
      .game-hubs, .market-kpi-grid { grid-template-columns: 1fr; }
      .binder-spread { grid-template-columns: 1fr; }
      .binder-rings { display: none; }
    }
    @media (max-width: 820px) {
      .nav-tabs { display: none; }
      .mobile-nav { display: flex; }
      .brand-sub { display: none; }
    }
    @media (hover: none) {
      .api-hover-overlay { opacity: 1 !important; pointer-events: auto !important; background: linear-gradient(to top, rgba(9, 9, 11, 0.94) 0%, rgba(9, 9, 11, 0.25) 55%, transparent 100%) !important; justify-content: flex-end !important; padding: 8px !important; gap: 5px !important; }
      .api-hover-btn { padding: 7px 8px !important; font-size: 11px !important; }
      .pocket-actions-top { display: flex !important; }
    }

    .deck-builder-layout { display: grid; grid-template-columns: 1.45fr 1fr; gap: 16px; }
    @media (max-width: 960px) { .deck-builder-layout { grid-template-columns: 1fr; } }
    .deck-panel { background: var(--bg-input); border: 1px solid var(--border); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 12px; }
    .deck-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 10px; border-radius: 10px; background: var(--bg-card); border: 1px solid var(--border); transition: border-color 0.15s; }
    .deck-row:hover { border-color: var(--neon-border); }
    .deck-hover-name { cursor: pointer; transition: color 0.15s; }
    .deck-row:hover .deck-hover-name { color: var(--neon); }
    .deck-status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .deck-status-owned { background: var(--emerald); box-shadow: 0 0 8px rgba(52, 211, 153, 0.6); }
    .deck-status-partial { background: #facc15; }
    .deck-status-missing { background: var(--danger); }

    .basic-lands-box {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 11px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    /* AI Deck Bot Box */
    .ai-bot-box {
      background: linear-gradient(135deg, rgba(153, 255, 204, 0.05) 0%, rgba(192, 132, 252, 0.06) 100%);
      border: 1px solid var(--neon-border);
      border-radius: 12px;
      padding: 11px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .ai-bot-presets {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }
    .ai-preset-chip {
      font-size: 10.5px;
      font-weight: 700;
      padding: 4px 8px;
      border-radius: 7px;
      background: rgba(14, 14, 18, 0.9);
      border: 1px solid var(--border);
      color: var(--text-muted);
      transition: 0.15s;
    }
    .ai-preset-chip:hover {
      border-color: var(--neon);
      color: var(--neon);
    }
    .ai-bot-reply {
      font-size: 11.5px;
      color: var(--text-main);
      background: rgba(9, 9, 11, 0.72);
      border: 1px solid var(--border);
      border-radius: 9px;
      padding: 8px 10px;
      line-height: 1.45;
    }

    .ai-coach-panel {
      background: linear-gradient(135deg, rgba(153, 255, 204, 0.06) 0%, rgba(192, 132, 252, 0.06) 100%);
      border: 1px solid var(--neon-border);
      border-radius: 14px;
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .ai-coach-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 10px;
    }
    .ai-coach-tip {
      background: rgba(14, 14, 18, 0.85);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 12px;
      line-height: 1.45;
    }

    .deck-card-tooltip {
      position: fixed;
      z-index: 9999;
      pointer-events: none;
      width: 225px;
      background: rgba(14, 14, 18, 0.96);
      border: 1px solid var(--neon-border);
      border-radius: 14px;
      padding: 8px;
      box-shadow: 0 22px 50px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(153, 255, 204, 0.15);
      backdrop-filter: blur(8px);
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: opacity 0.12s ease;
    }
    .deck-card-tooltip img {
      width: 100%;
      aspect-ratio: 2.5 / 3.5;
      object-fit: cover;
      border-radius: 9px;
      background: var(--bg-obsidian);
      display: block;
    }

    .curve-bars { display: flex; align-items: flex-end; gap: 8px; height: 76px; padding: 8px 10px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 10px; }
    .curve-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; height: 100%; justify-content: flex-end; }
    .curve-bar-fill { width: 100%; max-width: 28px; background: linear-gradient(180deg, var(--neon), #34d399); border-radius: 4px 4px 0 0; min-height: 3px; transition: height 0.25s ease; }

    .photo-scan-box { border: 1.5px dashed var(--neon-border); background: rgba(153, 255, 204, 0.04); border-radius: 14px; padding: 18px; display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; }
    .photo-preview-img { max-height: 220px; border-radius: 10px; border: 1px solid var(--border); object-fit: contain; }

    .info-chip-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .info-chip { background: var(--bg-input); border: 1px solid var(--border); border-radius: 9px; padding: 8px 10px; }
    .info-chip-label { font-family: var(--font-mono); font-size: 9.5px; color: var(--text-dim); text-transform: uppercase; }
    .info-chip-val { font-size: 13px; font-weight: 700; color: var(--text-main); margin-top: 2px; }
  </style>
</head>
<body>

  <!-- Floating Tooltip for Deck / Community Card Hover -->
  <div id="deckCardHoverTooltip" class="deck-card-tooltip hidden">
    <img id="deckTooltipImg" src="" alt="Card preview" />
    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:0 2px;">
      <span id="deckTooltipName" style="font-size:11.5px; font-weight:800; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"></span>
      <span id="deckTooltipPrice" class="mono" style="font-size:11px; font-weight:800; color:var(--neon); flex-shrink:0;"></span>
    </div>
    <div id="deckTooltipSub" class="mono" style="font-size:9.5px; color:var(--text-muted); padding:0 2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"></div>
  </div>

  <!-- ==================== USERNAME LOGIN / REGISTER SCREEN ==================== -->
  <div id="authScreen" class="auth-screen">
    <div class="auth-card">
      <div style="display:flex; align-items:center; gap:12px;">
        <div class="brand-logo">
          <div class="brand-logo-inner">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C12 2 7 7.2 7 12.2C7 15.1 9.2 17.5 12 17.5C14.8 17.5 17 15.1 17 12.2C17 10.6 16.3 9 15.4 7.8C15.1 9.2 14.1 10.1 13.1 10.1C13.8 7.5 12 2 12 2Z" fill="#f97316"/>
              <path d="M12 19L15.5 22H8.5L12 19Z" fill="#99FFCC"/>
            </svg>
          </div>
        </div>
        <div>
          <div class="brand-title">BurningMana <span class="accent">Dex</span></div>
          <div class="brand-sub">Zero-Email Privacy • Username Cloud Vault</div>
        </div>
      </div>

      <div class="auth-tabs">
        <button type="button" class="auth-tab active" id="authTabLogin">Sign In</button>
        <button type="button" class="auth-tab" id="authTabSignup">Create Account</button>
      </div>

      <div id="authMessageBox" class="auth-msg hidden"></div>

      <form id="authForm" style="display:flex; flex-direction:column; gap:12px;">
        <div class="form-group">
          <label>Username (3–24 letters, numbers or _)</label>
          <input type="text" id="authUsername" class="input-dark mono" required minlength="3" maxlength="24" pattern="[a-zA-Z0-9._-]+" autocomplete="username" placeholder="e.g. infernalis" />
        </div>
        <div class="form-group">
          <label>Password (min. 6 characters)</label>
          <input type="password" id="authPassword" class="input-dark" required minlength="6" autocomplete="current-password" placeholder="••••••••" />
        </div>
        <button type="submit" class="btn-neon" id="authSubmitBtn" style="padding:11px; font-size:13px; margin-top:4px;">Sign In to My Vault</button>
      </form>

      <div style="border-top:1px solid var(--border); padding-top:12px; display:flex; justify-content:space-between; align-items:center; font-size:11px; color:var(--text-dim);">
        <span>No email or personal info stored.</span>
        <button type="button" id="offlineGuestBtn" style="color:var(--text-muted); text-decoration:underline;">Local Mode</button>
      </div>
    </div>
  </div>

  <!-- ==================== MAIN APP SHELL ==================== -->
  <div id="appShell" class="hidden">
    <header>
      <div class="header-inner">
        <div class="brand">
          <div class="brand-logo">
            <div class="brand-logo-inner">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C12 2 7 7.2 7 12.2C7 15.1 9.2 17.5 12 17.5C14.8 17.5 17 15.1 17 12.2C17 10.6 16.3 9 15.4 7.8C15.1 9.2 14.1 10.1 13.1 10.1C13.8 7.5 12 2 12 2Z" fill="#f97316"/>
                <path d="M12 19L15.5 22H8.5L12 19Z" fill="#99FFCC"/>
              </svg>
            </div>
          </div>
          <div>
            <div class="brand-title">BurningMana <span class="accent">Dex</span> <span class="live-pill" id="cloudSyncBadge">☁ Cloud Ready</span></div>
            <div class="brand-sub" id="loggedUserLabel">Magic: The Gathering Collection Tracker</div>
          </div>
        </div>

        <nav class="nav-tabs">
          <button class="nav-btn active" id="nav-collection" data-tab="collection">Collection</button>
          <button class="nav-btn" id="nav-search" data-tab="search">Search</button>
          <button class="nav-btn" id="nav-binders" data-tab="binders">Binders</button>
          <button class="nav-btn" id="nav-decks" data-tab="decks">Decks</button>
          <button class="nav-btn" id="nav-wishlist" data-tab="wishlist">Wish List</button>
          <button class="nav-btn" id="nav-market" data-tab="market">Market <span class="nav-badge-drop hidden" id="navDropCountBadge">0</span></button>
          <button class="nav-btn" id="nav-community" data-tab="community">Community <span class="nav-badge-drop hidden" id="navCommunityMatchBadge">0</span></button>
        </nav>

        <div class="header-actions">
          <div class="game-switcher" role="group" aria-label="Game Switcher">
            <button type="button" class="game-switch-btn active-mtg" id="switchMtgBtn">Magic</button>
            <button type="button" class="game-switch-btn" id="switchPkmnBtn">Pokémon</button>
          </div>
          <button class="btn-secondary" id="logoutBtn" title="Sign Out">Sign Out</button>
        </div>
      </div>
    </header>

    <main>
      <!-- ==================== VIEW 1: COLLECTION ==================== -->
      <div id="view-collection" style="display:flex; flex-direction:column; gap:20px;">
        <section class="game-hubs" id="gameHubCards"></section>

        <section class="workspace-box">
          <div class="workspace-header">
            <div class="ws-left">
              <div class="ws-icon badge-mtg" id="activeGameIcon">MTG</div>
              <div>
                <div class="ws-title">
                  <span id="activeGameTitle">Magic: The Gathering Collection</span>
                  <span class="badge-game" id="activeGameBadge">Vault</span>
                </div>
                <div class="ws-sub" id="activeGameStats">0 cards • €0.00</div>
              </div>
            </div>

            <div class="ws-actions">
              <button class="btn-secondary" id="addForCurrentGameBtn" style="color:var(--neon);">+ Add Magic Card</button>
              <button class="btn-secondary" id="refreshPricesBtn">↻ Sync Live Prices</button>
              <button class="btn-secondary" id="exportBackupBtn" title="Export your collection backup as JSON">⬇ Backup</button>
              <label class="btn-secondary" style="display:inline-flex; align-items:center; cursor:pointer; color:var(--neon);" title="Import a previously saved JSON backup">
                ⬆ Restore
                <input type="file" id="importBackupFile" accept=".json,application/json" style="display:none;" />
              </label>
            </div>
          </div>

          <div class="filter-bar">
            <input type="text" id="localSearch" class="input-dark search-grow" placeholder="Search your cards..." />

            <div class="filter-right">
              <button type="button" class="btn-secondary" id="toggleLooseOnlyBtn" title="Show only cards not assigned to any deck or binder">Loose / Unassigned</button>
              <button type="button" class="btn-secondary" id="toggleTradeOnlyBtn" title="Show only cards marked For Trade">⇄ For Trade</button>
              <select id="localVariantFilter" class="select-dark" title="Filter by card version / rarity">
                <option value="all">All Versions / Rarities</option>
              </select>
              <select id="localSortSelect" class="select-dark" title="Sort collection">
                <option value="recent">Recently Added</option>
                <option value="price_desc">Highest Value (€ ↓)</option>
                <option value="price_asc">Lowest Value (€ ↑)</option>
                <option value="set_num">Set &amp; Number</option>
                <option value="name_asc">Name (A → Z)</option>
              </select>
              <button type="button" class="btn-secondary" id="clearLocalFiltersBtn" style="color:var(--text-muted);" title="Reset search and filters">✕ Clear</button>
              <div class="toggle-group" id="colViewModeGroup">
                <button class="toggle-opt active" id="mode-grid">Cards</button>
                <button class="toggle-opt" id="mode-table">Ledger</button>
              </div>
            </div>
          </div>

          <div id="collectionGrid" class="cards-horizontal-row"></div>

          <div id="collectionSeeMoreWrap" style="display:flex; justify-content:center; align-items:center; padding-top:2px;">
            <button type="button" class="btn-secondary" id="toggleCollectionExpandBtn" style="color:var(--neon); border-color:var(--neon-border); padding:8px 20px;">See more ↓</button>
          </div>

          <div id="collectionTableWrap" class="table-wrap hidden">
            <table>
              <thead>
                <tr>
                  <th>Card</th>
                  <th>Set / No.</th>
                  <th>Lang / Cond.</th>
                  <th>Allocation</th>
                  <th class="text-right">Qty</th>
                  <th class="text-right">Market Unit</th>
                  <th class="text-right">Total Value</th>
                </tr>
              </thead>
              <tbody id="collectionTableBody"></tbody>
            </table>
          </div>
        </section>

        <div class="grand-bar">
          <div>
            <span class="dot-live"></span>
            <span>Total Collection Value:</span>
            <strong class="mono" style="color:#fff; font-size:14px; margin-left:4px;" id="grandTotalValue">€0.00</strong>
          </div>
          <div class="mono" style="font-size:11px;" id="lastSyncText">Cardmarket EUR • Scryfall</div>
        </div>
      </div>

      <!-- ==================== VIEW: DEDICATED CARD SEARCH ==================== -->
      <div id="view-search" class="hidden" style="display:flex; flex-direction:column; gap:20px;">
        <section class="workspace-box">
          <div class="workspace-header">
            <div class="ws-left">
              <div class="ws-icon" style="background:var(--neon-bg); color:var(--neon); border:1px solid var(--neon-border);">🔍</div>
              <div>
                <div class="ws-title">
                  <span>Scryfall Card Explorer</span>
                  <span class="badge-game badge-mtg" id="pageSearchCountBadge">Ready</span>
                </div>
                <div class="ws-sub">Browse any Magic card, set or printing without adding it — hover any card to save to your Collection or Wish List</div>
              </div>
            </div>
            <div class="ws-actions" style="align-items:center;">
              <span style="font-size:11px; color:var(--text-muted);">Target Wish List:</span>
              <select id="pageSearchTargetWishList" class="select-dark" title="Choose which Wish List receives cards added from Search"></select>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            <div class="search-row">
              <select id="pageSearchLang" class="select-dark" title="Card Print Language">
                <option value="all">🌐 All Languages</option>
                <option value="EN">🇬🇧 English (EN)</option>
                <option value="PT">🇵🇹 Português (PT)</option>
                <option value="JP">🇯🇵 日本語 (JP)</option>
                <option value="ZH">🇨🇳 中文 (ZH)</option>
                <option value="KO">🇰🇷 한국어 (KO)</option>
              </select>
              <input type="text" id="pageSearchQuery" class="input-dark search-grow" placeholder="Search card name, Oracle text or type (e.g. Lightning Bolt, t:goblin)..." />
              <input type="text" id="pageSearchSet" class="input-dark" style="min-width:210px;" list="apiSetDatalist" placeholder="Select or type Set..." />
              <button type="button" class="btn-neon" id="pageSearchRunBtn">Search</button>
              <button type="button" class="btn-secondary" id="pageSearchClearBtn">✕ Clear</button>
            </div>

            <div class="search-subbar">
              <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                <div class="toggle-group" id="pageSearchFinishToggle">
                  <button type="button" class="toggle-opt active" data-page-finish="all">All</button>
                  <button type="button" class="toggle-opt" data-page-finish="normal">Normal</button>
                  <button type="button" class="toggle-opt" data-page-finish="foil">✦ Foil</button>
                </div>
                <select id="pageSearchEra" class="select-dark">
                  <option value="all">All MTG Eras</option>
                  <option value="mtg_recent">Modern Horizons / Recent (2021–Present)</option>
                  <option value="mtg_modern">Modern Frame Era (2003–2020)</option>
                  <option value="mtg_old">Old Border / Pre-Modern (1993–2003)</option>
                </select>
                <select id="pageSearchVariant" class="select-dark">
                  <option value="all">All MTG Rarities &amp; Frames</option>
                  <option value="nonfoil">Regular / Non-Foil</option>
                  <option value="foil">Foil / Etched Foil</option>
                  <option value="borderless">Borderless / Extended Art</option>
                  <option value="showcase">Showcase / Retro Frame</option>
                  <option value="mythic">Mythic Rare</option>
                  <option value="rare">Rare</option>
                  <option value="uncommon_common">Uncommon / Common</option>
                </select>
                <select id="pageSearchSort" class="select-dark">
                  <option value="set_asc">Order in Set (1 → 999)</option>
                  <option value="price_desc">Market Value: Highest (€ ↓)</option>
                  <option value="price_asc">Market Value: Lowest (€ ↑)</option>
                  <option value="date_desc">Release Date: Newest First</option>
                  <option value="date_asc">Release Date: Oldest First</option>
                  <option value="name_asc">Card Name (A → Z)</option>
                </select>
              </div>
              <span class="mono" style="font-size:11px; color:var(--text-dim);">Hover card to + Collection / ★ Wish List</span>
            </div>
          </div>

          <div id="pageSearchResults" class="standalone-search-grid">
            <div style="grid-column:1/-1; text-align:center; padding:54px 16px; font-size:12px; color:var(--text-dim); background:var(--bg-input); border:1px solid var(--border); border-radius:14px;">
              Type a <strong>Card Name</strong> or select a <strong>Set</strong> above to explore printings and live Cardmarket EUR prices.
            </div>
          </div>
        </section>
      </div>

      <!-- ==================== VIEW 2: BINDERS ==================== -->
      <div id="view-binders" class="hidden" style="display:flex; flex-direction:column; gap:16px;">
        <div id="binderLibraryView" style="display:flex; flex-direction:column; gap:16px;">
          <div class="binder-toolbar">
            <div style="font-size:12px; color:var(--text-muted);">Your physical MTG binders</div>
            <div class="filter-right">
              <button class="btn-neon" id="openNewBinderBtn">+ Create New Binder</button>
            </div>
          </div>

          <div class="workspace-box">
            <div class="workspace-header" style="padding-bottom:12px;">
              <div>
                <h2 style="font-size:18px; font-weight:800;">Physical Binder Shelf</h2>
                <p style="font-size:12px; color:var(--text-muted);">Customize each album with its own cover image, spine color, pocket grid &amp; theme subtitle.</p>
              </div>
            </div>
            <div id="binderShelfGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(295px, 1fr)); gap:18px;"></div>
          </div>
        </div>

        <div id="binderReaderView" class="hidden" style="display:flex; flex-direction:column; gap:16px;">
          <div class="binder-toolbar">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn-secondary" id="backToBinderShelfBtn">← Back to Binders</button>
              <span class="badge-game badge-mtg" id="readerGameBadge">MTG</span>
              <span class="page-indicator" id="binderSpecBadge">3×3 (9-Pocket)</span>
              <span id="swapModeHintBadge" class="hidden" style="font-size:11px; padding:5px 10px; border-radius:8px; background:var(--neon-bg); border:1px solid var(--neon-border); color:var(--neon); font-weight:700;">⇄ Click any pocket to swap / move card (or click ⇄ again to cancel)</span>
            </div>
            <div class="filter-right">
              <button type="button" class="btn-secondary" id="openAutoFillBinderBtn" style="color:var(--emerald); border-color:rgba(52, 211, 153, 0.4);">⚡ Auto-Fill Set</button>
              <button type="button" class="btn-secondary" id="editCurrentBinderBtn" style="color:var(--neon);">✎ Edit Cover &amp; Settings</button>
            </div>
          </div>

          <div class="binder-cover" id="binderReaderCoverShell">
            <div class="binder-reader-banner" id="binderReaderBanner">
              <div style="display:flex; align-items:center; gap:12px; min-width:0;">
                <img id="readerCoverThumb" class="binder-reader-thumb hidden" alt="Binder cover" />
                <div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span id="readerColorDot" style="width:12px; height:12px; border-radius:50%; display:inline-block; border:1px solid rgba(255,255,255,0.3);"></span>
                    <h2 style="font-size:18px; font-weight:800;" id="binderTitleDisplay">Binder</h2>
                  </div>
                  <p style="font-size:12px; color:var(--text-muted); margin-top:2px;" id="binderSubtitleDisplay">Flip pages with buttons or Left/Right arrow keys • Click any pocket to inspect, move or fill</p>
                </div>
              </div>

              <div class="page-controls">
                <button class="btn-secondary" id="prevSpreadBtn">◀ Prev Page</button>
                <span class="page-indicator" id="spreadPageIndicator">Pages 1–2 of 4</span>
                <button class="btn-secondary" id="nextSpreadBtn">Next Page ▶</button>
              </div>
            </div>

            <div class="binder-spread">
              <div class="binder-rings" id="binderRingsContainer">
                <div class="ring-loop"></div>
                <div class="ring-loop"></div>
                <div class="ring-loop"></div>
              </div>

              <div class="binder-page" id="binderLeftPage">
                <div class="page-meta">
                  <span id="leftPageLabel">PAGE 1 (FRONT)</span>
                  <span id="leftPageValue">€0.00</span>
                </div>
                <div class="pocket-grid" id="leftPageGrid"></div>
              </div>

              <div class="binder-page" id="binderRightPage">
                <div class="page-meta">
                  <span id="rightPageLabel">PAGE 2 (BACK)</span>
                  <span id="rightPageValue">€0.00</span>
                </div>
                <div class="pocket-grid" id="rightPageGrid"></div>
              </div>
            </div>

            <div class="binder-footer">
              <div class="jump-pills" id="pageJumpPills"></div>
              <button class="btn-secondary" id="addSheetBtn">+ Add 2 Pages (1 Sheet)</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ==================== VIEW 3: WISH LIST (MULTIPLE LISTS) ==================== -->
      <div id="view-wishlist" class="hidden" style="display:flex; flex-direction:column; gap:20px;">
        <section class="workspace-box">
          <div class="workspace-header">
            <div class="ws-left">
              <div class="ws-icon" style="background:var(--neon-bg); color:var(--neon); border:1px solid var(--neon-border);">★</div>
              <div>
                <div class="ws-title">
                  <span id="activeWishListHeading">Main Wish List</span>
                  <span class="badge-game" style="background:var(--neon-bg); color:var(--neon); border:1px solid var(--neon-border);" id="wishTotalBadge">0 targets</span>
                </div>
                <div class="ws-sub" id="wishStatsSub">Target Budget: €0.00 • Track cards you want to buy or trade for</div>
              </div>
            </div>
            <div class="ws-actions">
              <button type="button" class="btn-secondary" id="createWishListBtn" style="color:var(--neon);">+ New Wish List</button>
              <button type="button" class="btn-secondary" id="renameWishListBtn">✎ Rename</button>
              <button type="button" class="btn-secondary" id="deleteWishListBtn" style="color:var(--danger);">Delete List</button>
              <button class="btn-neon" id="openWishSearchBtn">+ Add Card</button>
            </div>
          </div>

          <div class="wishlist-tabs-bar" id="wishListTabsBar"></div>

          <div class="filter-bar">
            <div class="filter-right" style="flex:1; justify-content:flex-end;">
              <input type="text" id="wishLocalSearch" class="input-dark search-grow" placeholder="Filter active wish list..." />
              <select id="wishVariantFilter" class="select-dark" title="Filter wish list by version / rarity">
                <option value="all">All Versions / Rarities</option>
              </select>
              <button type="button" class="btn-secondary" id="clearWishFiltersBtn" style="color:var(--text-muted);">✕ Clear Filters</button>
            </div>
          </div>

          <div id="wishListGrid" class="cards-grid"></div>
        </section>
      </div>

      <!-- ==================== VIEW 4: DECK BUILDER & AI BOT ==================== -->
      <div id="view-decks" class="hidden" style="display:flex; flex-direction:column; gap:18px;">
        <div id="deckLibraryView" style="display:flex; flex-direction:column; gap:16px;">
          <div class="binder-toolbar">
            <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
              <div class="toggle-group">
                <button type="button" class="toggle-opt active" id="deckModeMyBtn">My Decks</button>
                <button type="button" class="toggle-opt" id="deckModeSugBtn" style="color:var(--neon);">✦ Suggested Decks (8)</button>
              </div>
            </div>
            <div class="filter-right">
              <div id="suggestedFilterBar" class="hidden" style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                <select id="sugStyleFilter" class="select-dark" title="Filter suggested archetypes">
                  <option value="all">All Archetypes &amp; Formats</option>
                  <option value="commander">Commander (100)</option>
                  <option value="60card">60-Card Constructed</option>
                  <option value="aggro">Aggro / Tribal / Tempo</option>
                  <option value="control">Control / Ramp / Combo</option>
                </select>
                <button type="button" class="btn-secondary" id="shuffleSuggestedBtn" title="Shuffle suggested order">↻ Shuffle</button>
              </div>
              <button type="button" class="btn-neon" id="openNewDeckBtn">+ New Deck</button>
            </div>
          </div>

          <div class="workspace-box">
            <div class="workspace-header" style="padding-bottom:12px;">
              <div>
                <h2 style="font-size:18px; font-weight:800;" id="deckShelfHeading">Deck Builder &amp; Collection Checker</h2>
                <p style="font-size:12px; color:var(--text-muted);" id="deckShelfSubheading">Build Commander, 60-card and Limited decks and see immediately which cards you own vs. need.</p>
              </div>
            </div>
            <div id="deckShelfGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(295px, 1fr)); gap:16px;"></div>
          </div>
        </div>

        <div id="deckEditorView" class="hidden" style="display:flex; flex-direction:column; gap:16px;">
          <div class="binder-toolbar">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn-secondary" id="backToDeckShelfBtn">← Back to Decks</button>
              <span class="badge-game" id="deckEditorGameBadge">MTG</span>
              <span class="page-indicator" id="deckFormatBadge">Commander (100)</span>
            </div>
            <div class="filter-right">
              <button type="button" class="btn-neon" id="runAiDeckCoachBtn">✦ AI Deck Feedback</button>
              <button type="button" class="btn-secondary" id="addMissingToWishBtn" style="color:#facc15;">★ Send Missing to Wish List</button>
              <button type="button" class="btn-secondary" id="deleteCurrentDeckBtn" style="color:var(--danger);">Delete Deck</button>
            </div>
          </div>

          <div class="workspace-box">
            <div class="workspace-header">
              <div>
                <h2 style="font-size:18px; font-weight:800;" id="deckEditorTitle">Deck Name</h2>
                <div class="ws-sub" id="deckEditorStats">0 / 100 cards • Owned: 0 • Missing: 0 • Est. Value: €0.00</div>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <input type="text" id="deckNotesInput" class="input-dark" style="min-width:240px;" placeholder="Deck strategy / Commander / notes..." />
              </div>
            </div>

            <div id="aiDeckCoachPanel" class="ai-coach-panel hidden">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span class="badge-game" style="background:var(--neon-bg); color:var(--neon); border:1px solid var(--neon-border);">✦ AI DECK COACH</span>
                  <strong style="font-size:14px;" id="aiCoachHeadline">Deck Evaluation &amp; Tuning Feedback</strong>
                </div>
                <button type="button" class="btn-secondary" style="padding:3px 9px; font-size:11px;" id="closeAiCoachBtn">✕ Hide</button>
              </div>
              <p style="font-size:12.5px; color:var(--text-main);" id="aiCoachSummary"></p>
              <div class="ai-coach-grid" id="aiCoachTipsGrid"></div>
            </div>

            <div class="deck-builder-layout">
              <div class="deck-panel">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:13px; font-weight:800;">Decklist <span style="font-size:11px; font-weight:400; color:var(--text-dim);">(hover card name to preview)</span></span>
                  <span class="mono" style="font-size:11px; color:var(--text-muted);" id="deckOwnedSummary">● Owned  ● Partial  ● Missing</span>
                </div>

                <div>
                  <div class="mono" style="font-size:10px; color:var(--text-dim); margin-bottom:4px;">MANA VALUE CURVE</div>
                  <div class="curve-bars" id="deckCurveBars"></div>
                </div>

                <div id="deckCardRows" style="display:flex; flex-direction:column; gap:8px; max-height:460px; overflow-y:auto;"></div>
              </div>

              <div class="deck-panel">
                <div id="basicResourcesBox" class="basic-lands-box hidden">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:12px; font-weight:800; color:var(--neon);" id="basicResourcesTitle">⛰ Quick Add Basic Lands (Auto-Owned)</span>
                    <span class="mono" style="font-size:9.5px; color:var(--text-dim);">No vault entry needed</span>
                  </div>
                  <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                    <select id="basicResourceSelect" class="select-dark" style="flex:1; min-width:150px;"></select>
                    <input type="number" id="basicResourceQtyInput" class="input-dark mono" value="1" min="1" max="99" style="width:68px; text-align:center;" title="Quantity to add" />
                    <button type="button" class="btn-neon" id="addBasicResourceDropdownBtn" style="padding:8px 14px;">+ Add</button>
                  </div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                  <span style="font-size:13px; font-weight:800;">Deck Assistant &amp; Cards</span>
                  <div class="toggle-group">
                    <button type="button" class="toggle-opt active" id="deckSrcColBtn">My Vault</button>
                    <button type="button" class="toggle-opt" id="deckSrcApiBtn">Live API</button>
                    <button type="button" class="toggle-opt" id="deckSrcAiBtn" style="color:var(--neon);">🤖 AI Bot</button>
                  </div>
                </div>

                <div id="deckStandardSearchRow" style="display:flex; gap:8px;">
                  <input type="text" id="deckAddSearchInput" class="input-dark search-grow" placeholder="Search card to add to deck..." />
                  <button type="button" class="btn-neon" id="deckAddSearchBtn">Search</button>
                </div>

                <div id="deckAiBotPanel" class="ai-bot-box hidden">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:12px; font-weight:800; color:var(--neon);">🤖 AI Deck Builder Assistant</span>
                    <span class="mono" style="font-size:9.5px; color:var(--text-muted);">Scryfall + Vault Synergy</span>
                  </div>
                  <div class="ai-bot-presets">
                    <button type="button" class="ai-preset-chip" data-ai-prompt="Suggest ramp and mana rocks for my deck's colors">⚡ Ramp &amp; Rocks</button>
                    <button type="button" class="ai-preset-chip" data-ai-prompt="Suggest card draw and card advantage in my colors">📖 Card Draw</button>
                    <button type="button" class="ai-preset-chip" data-ai-prompt="Suggest targeted removal and board wipes in my colors">🗡 Removal</button>
                    <button type="button" class="ai-preset-chip" data-ai-prompt="Suggest synergy cards from my own Vault that fit this deck">📦 From My Vault</button>
                    <button type="button" class="ai-preset-chip" data-ai-prompt="Auto-balance basic lands for my deck's colors and format">⛰ Auto-Fill Lands</button>
                  </div>
                  <div style="display:flex; gap:8px;">
                    <input type="text" id="deckAiPromptInput" class="input-dark search-grow" placeholder="Ask the AI Bot (e.g. 'Add goblin lords' or 'Suggest green finishers')..." />
                    <button type="button" class="btn-neon" id="deckAiSendBtn">Ask</button>
                  </div>
                  <div id="deckAiBotMessage" class="ai-bot-reply">
                    Tell me what your deck needs (e.g. <em>"ramp for black/red"</em>, <em>"elf synergies"</em>, <em>"removal"</em>) or click a quick button above!
                  </div>
                </div>

                <div id="deckPickerResults" style="display:flex; flex-direction:column; gap:8px; max-height:420px; overflow-y:auto;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ==================== VIEW 5: MARKET RADAR & SALES HUB ==================== -->
      <div id="view-market" class="hidden" style="display:flex; flex-direction:column; gap:20px;">
        <div class="binder-toolbar">
          <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
            <div class="market-sub-tabs">
              <button type="button" class="market-sub-btn active" id="mktTabRadarBtn">📡 Market Radar &amp; Drops</button>
              <button type="button" class="market-sub-btn" id="mktTabSalesBtn">🏷️ My Listings &amp; Sales</button>
            </div>
          </div>
          <div class="filter-right" id="mktSalesTopActions">
            <button type="button" class="btn-secondary" id="btnCopyMarketList" title="Copy active listings formatted for Cardmarket / Discord / OLX">📋 Copy Active List</button>
            <button type="button" class="btn-neon" id="btnOpenNewListingModal">+ List Card for Sale</button>
          </div>
        </div>

        <div id="marketRadarSubView" style="display:flex; flex-direction:column; gap:20px;">
          <section class="workspace-box">
            <div class="workspace-header">
              <div class="ws-left">
                <div class="ws-icon" style="background:var(--neon-bg); color:var(--neon); border:1px solid var(--neon-border);">€</div>
                <div>
                  <div class="ws-title">
                    <span>Market Radar &amp; Buying Planner</span>
                    <span class="badge-game" style="background:var(--neon-bg); color:var(--neon); border:1px solid var(--neon-border);">Cardmarket EUR</span>
                  </div>
                  <div class="ws-sub">Track Wish List price drops, explore live market movers, and calculate deck completion budgets</div>
                </div>
              </div>
              <div class="ws-actions">
                <button type="button" class="btn-neon" id="checkWishDropsBtn">↻ Check Price Drops</button>
              </div>
            </div>

            <div class="market-kpi-grid" id="marketBudgetKpis"></div>
          </section>

          <section class="workspace-box">
            <div class="workspace-header">
              <div class="ws-left">
                <div class="ws-icon" style="background:rgba(52, 211, 153, 0.14); color:var(--emerald); border:1px solid rgba(52, 211, 153, 0.4);">↓</div>
                <div>
                  <div class="ws-title">
                    <span>Wish List Price Drops</span>
                    <span class="badge-game" style="background:rgba(52, 211, 153, 0.14); color:var(--emerald); border:1px solid rgba(52, 211, 153, 0.4);" id="marketDropCountBadge">0 drops</span>
                  </div>
                  <div class="ws-sub">Cards across all your Wish Lists whose current Cardmarket/API price dropped compared to your saved price</div>
                </div>
              </div>
            </div>

            <div id="marketDropsGrid" class="cards-grid"></div>
          </section>

          <section class="workspace-box">
            <div class="workspace-header">
              <div class="ws-left">
                <div class="ws-icon badge-mtg" id="marketMoverGameIcon">MTG</div>
                <div>
                  <div class="ws-title">
                    <span>Market Movers &amp; Highlights</span>
                  </div>
                  <div class="ws-sub">Browse live high-demand chase cards, staples &amp; recent releases</div>
                </div>
              </div>
              <div class="filter-right">
                <select id="marketFeedCategory" class="select-dark">
                  <option value="chase">Top Chase / Alt-Arts</option>
                  <option value="staples">High-Demand / Staples</option>
                  <option value="recent">Recent Releases</option>
                </select>
                <button type="button" class="btn-secondary" id="refreshMarketFeedBtn">↻ Refresh Feed</button>
              </div>
            </div>

            <div id="marketMoversGrid" class="cards-grid"></div>
          </section>

          <section class="workspace-box">
            <div class="workspace-header" style="padding-bottom:10px;">
              <div>
                <h3 style="font-size:15px; font-weight:800;">Cardmarket Direct Shortcuts</h3>
                <p style="font-size:11px; color:var(--text-muted);">Jump straight to Cardmarket Europe to compare seller prices, shipping &amp; trends</p>
              </div>
            </div>
            <div class="market-links-grid">
              <a href="https://www.cardmarket.com/en/Magic/Products/Singles" target="_blank" rel="noopener" class="market-link-card">
                <div>
                  <div style="font-size:13px; font-weight:800; color:var(--mtg);">Magic: The Gathering Singles</div>
                  <div style="font-size:11px; color:var(--text-muted);">Cardmarket Europe • Live Prices</div>
                </div>
                <span class="mono" style="color:var(--neon);">↗</span>
              </a>
            </div>
          </section>
        </div>

        <div id="marketSalesSubView" class="hidden" style="display:flex; flex-direction:column; gap:20px;">
          <section class="workspace-box">
            <div class="workspace-header">
              <div class="ws-left">
                <div class="ws-icon" style="background:var(--neon-bg); color:var(--neon); border:1px solid var(--neon-border);">🏷️</div>
                <div>
                  <div class="ws-title">
                    <span>Seller Stock &amp; Sales Ledger</span>
                    <span class="badge-game" style="background:var(--neon-bg); color:var(--neon); border:1px solid var(--neon-border);">Cloud Synced</span>
                  </div>
                  <div class="ws-sub">Manage cards listed for sale, compare against Cardmarket EU Trend, and track net profit (5% fee calculated)</div>
                </div>
              </div>
              <div class="ws-actions">
                <button type="button" class="btn-secondary" id="btnCopyMarketList2">📋 Copy Active List</button>
                <button type="button" class="btn-neon" id="btnOpenNewListingModal2">+ List Card for Sale</button>
              </div>
            </div>

            <div class="market-sales-kpis">
              <div class="market-kpi-card">
                <div class="market-kpi-label">Active Listings</div>
                <div class="market-kpi-val" id="salesKpiListedCount">0</div>
                <div class="market-kpi-sub" id="salesKpiListedUnits">0 units available</div>
              </div>
              <div class="market-kpi-card">
                <div class="market-kpi-label">Stock Value Listed</div>
                <div class="market-kpi-val" style="color:var(--neon);" id="salesKpiStockValue">€0.00</div>
                <div class="market-kpi-sub">Total asking value</div>
              </div>
              <div class="market-kpi-card">
                <div class="market-kpi-label">Completed Sales</div>
                <div class="market-kpi-val" style="color:var(--emerald);" id="salesKpiSoldTotal">€0.00</div>
                <div class="market-kpi-sub" id="salesKpiSoldCount">0 units sold</div>
              </div>
              <div class="market-kpi-card">
                <div class="market-kpi-label">Net Profit (Sold)</div>
                <div class="market-kpi-val" style="color:#facc15;" id="salesKpiNetProfit">€0.00</div>
                <div class="market-kpi-sub">After 5% fee &amp; buy cost</div>
              </div>
            </div>

            <div class="filter-bar">
              <input type="text" id="salesSearchInput" class="input-dark search-grow" placeholder="Search card name, set or notes..." />
              <div class="filter-right">
                <select id="salesFilterStatus" class="select-dark">
                  <option value="all">All Statuses</option>
                  <option value="listed">For Sale</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Sold</option>
                </select>
                <select id="salesFilterCondition" class="select-dark">
                  <option value="all">All Conditions</option>
                  <option value="MT">MT</option>
                  <option value="NM">NM</option>
                  <option value="EX">EX</option>
                  <option value="GD">GD</option>
                  <option value="LP">LP / PL</option>
                </select>
                <select id="salesSortSelect" class="select-dark">
                  <option value="recent">Most Recent</option>
                  <option value="price_desc">Price: High → Low (€ ↓)</option>
                  <option value="price_asc">Price: Low → High (€ ↑)</option>
                  <option value="diff_desc">Highest Margin vs Trend</option>
                </select>
              </div>
            </div>

            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Card / Set</th>
                    <th>Game</th>
                    <th>Cond. / Lang</th>
                    <th class="text-right">Qty</th>
                    <th class="text-right">My Price</th>
                    <th class="text-right">Trend EU</th>
                    <th class="text-right">Net Profit</th>
                    <th>Status</th>
                    <th class="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody id="salesLedgerTableBody"></tbody>
              </table>
            </div>
          </section>
        </div>
      </div>

      <!-- ==================== VIEW 6: COMMUNITY & TRADE HUB ==================== -->
      <div id="view-community" class="hidden" style="display:flex; flex-direction:column; gap:20px;">
        <!-- Smart Trade Match Engine -->
        <section class="workspace-box">
          <div class="workspace-header">
            <div class="ws-left">
              <div class="ws-icon" style="background:var(--neon-bg); color:var(--neon); border:1px solid var(--neon-border);">⇄</div>
              <div>
                <div class="ws-title">
                  <span>Community Hub &amp; Trade Matcher</span>
                  <span class="badge-game badge-mtg" id="communityMemberCountBadge">0 Members</span>
                </div>
                <div class="ws-sub">Share your Trade Binder, Wish Lists &amp; best pulls with friends — your private Vault stays 100% locked</div>
              </div>
            </div>
            <div class="ws-actions">
              <button type="button" class="btn-secondary" id="refreshCommunityBtn">↻ Refresh Feed</button>
              <button type="button" class="btn-neon" id="publishCommunityNowBtn">☁ Publish My Profile</button>
            </div>
          </div>

          <div class="community-match-grid">
            <div class="match-panel">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:13px; font-weight:800; color:var(--neon);">🎁 Cards You Own That Friends Want</span>
                <span class="mono" style="font-size:11px; color:var(--text-muted);" id="matchTheyWantCount">0 matches</span>
              </div>
              <div id="matchTheyWantList" style="display:flex; flex-direction:column; gap:7px; max-height:240px; overflow-y:auto;"></div>
            </div>

            <div class="match-panel">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:13px; font-weight:800; color:#fb923c;">🔥 Friends' Trade Cards On Your Wish List</span>
                <span class="mono" style="font-size:11px; color:var(--text-muted);" id="matchYouWantCount">0 matches</span>
              </div>
              <div id="matchYouWantList" style="display:flex; flex-direction:column; gap:7px; max-height:240px; overflow-y:auto;"></div>
            </div>
          </div>
        </section>
        <!-- My Public Sharing Settings -->
        <section class="workspace-box">
          <div class="workspace-header" style="padding-bottom:10px;">
            <div>
              <h3 style="font-size:15px; font-weight:800;">My Community Sharing Settings</h3>
              <p style="font-size:11px; color:var(--text-muted);">Choose exactly what appears on your public profile (updates automatically when you edit cards or click Publish)</p>
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-group">
              <label>Public Bio / Trade Note</label>
              <input type="text" id="commBioInput" class="input-dark" placeholder="e.g. Looking for Elves & Rakdos Goblins! Open to trades in VFX / Lisbon." />
            </div>
            <div class="form-group">
              <label>Auto-Share a Binder as Trade Binder (Optional)</label>
              <select id="commTradeBinderSelect" class="select-dark">
                <option value="">Only individually marked "For Trade" cards</option>
              </select>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:18px; align-items:center; padding-top:4px;">
            <label class="switch-label">
              <input type="checkbox" id="commShareWishlistsChk" checked />
              <span>Share my Wish Lists publicly with friends</span>
            </label>
            <label class="switch-label">
              <input type="checkbox" id="commShareMarketChk" checked />
              <span>Include active "For Sale" Market listings in my Trade List</span>
            </label>
            <span class="mono" style="font-size:11px; color:var(--neon); margin-left:auto;" id="commMyStatsPreview">0 Trade Cards • 0 Showcase Pulls</span>
          </div>
        </section>

        <!-- Community Members Directory -->
        <section class="workspace-box">
          <div class="workspace-header">
            <div>
              <h3 style="font-size:16px; font-weight:800;">Players &amp; Trade Binders</h3>
              <p style="font-size:11px; color:var(--text-muted);">Click any player to inspect their Showcase Pulls, Trade List &amp; Wish Lists</p>
            </div>
            <input type="text" id="commSearchInput" class="input-dark" style="min-width:240px;" placeholder="Filter by @username or card name..." />
          </div>

          <div id="communityMembersGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:16px;"></div>
        </section>
      </div>
      <!-- ==================== DEDICATED POKÉMON VIEW ==================== -->
      <div id="pokemonView" class="hidden" style="flex-direction:column; gap:20px;">
        <section class="workspace-box">
          <div class="workspace-header">
            <div class="ws-left">
              <div class="ws-icon" style="background:rgba(250, 204, 21, 0.16); color:#facc15; border:1px solid rgba(250, 204, 21, 0.42);">PKMN</div>
              <div>
                <div class="ws-title">
                  <span>Pokémon TCG Vault &amp; Binders</span>
                  <span class="badge-game" style="background:rgba(250, 204, 21, 0.16); color:#facc15; border:1px solid rgba(250, 204, 21, 0.42);">Pokémon</span>
                </div>
                <div class="ws-sub" id="pkmnVaultStats">0 cards • €0.00 • Connected to Supabase</div>
              </div>
            </div>
            <div class="ws-actions">
              <button type="button" class="btn-neon" id="openPkmnAddModalBtn" style="background:#facc15; color:#09090b;">+ Add Card</button>
            </div>
          </div>

          <div id="pkmnWorkspaceContent" style="text-align:center; padding:44px 16px; font-size:12px; color:var(--text-muted); background:var(--bg-input); border:1px solid var(--border); border-radius:14px;">
            Vista de Pokémon pronta. No próximo passo ligamos aqui os teus Binders e a pesquisa via <code>js/pokemon/pokemonApi.js</code>.
          </div>
        </section>
      </div>
    </main>

    <nav class="mobile-nav">
      <button class="nav-btn active" id="mnav-collection" data-tab="collection">Vault</button>
      <button class="nav-btn" id="mnav-search" data-tab="search">Search</button>
      <button class="nav-btn" id="mnav-binders" data-tab="binders">Binders</button>
      <button class="nav-btn" id="mnav-decks" data-tab="decks">Decks</button>
      <button class="nav-btn" id="mnav-wishlist" data-tab="wishlist">Wish</button>
      <button class="nav-btn" id="mnav-market" data-tab="market">Market</button>
      <button class="nav-btn" id="mnav-community" data-tab="community">Social</button>
    </nav>
  </div>

  <!-- ==================== MODALS ==================== -->
  <!-- COMMUNITY PROFILE VIEWER MODAL -->
  <div id="communityProfileModal" class="modal-backdrop hidden">
    <div class="modal-box">
      <div class="modal-head">
        <div>
          <h3 style="font-size:17px; font-weight:800;" id="commModalUsername">@username</h3>
          <p style="font-size:11.5px; color:var(--text-muted);" id="commModalBio">Player profile</p>
        </div>
        <button type="button" class="btn-secondary" data-close="communityProfileModal">✕</button>
      </div>
      <div class="modal-body" id="commModalBody"></div>
    </div>
  </div>

  <div id="liveSearchModal" class="modal-backdrop hidden">
    <div class="modal-box">
      <div class="modal-head">
        <div>
          <h3 style="font-size:16px; font-weight:800;" id="addModalTitle">Add Card to Collection</h3>
          <p style="font-size:11px; color:var(--text-muted);" id="addModalSub">Search by card name, load an entire set, and pick the exact Foil or Non-Foil printing</p>
        </div>
        <button class="btn-secondary" data-close="liveSearchModal">✕</button>
      </div>

      <div class="search-controls">
        <div class="modal-mode-bar">
          <button type="button" class="modal-mode-btn active" id="tabAddApi" data-add-mode="api">🔍 Live API Search</button>
          <button type="button" class="modal-mode-btn" id="tabAddPhoto" data-add-mode="photo">📷 Scan / Photo Search</button>
          <button type="button" class="modal-mode-btn" id="tabAddManual" data-add-mode="manual">✍️ Manual Entry</button>
        </div>

        <div class="search-row" id="apiSearchRow">
          <input type="hidden" id="apiGameSelect" value="mtg" />
          <select id="apiLangSelect" class="select-dark" title="Card Print Language">
            <option value="all">🌐 All Languages</option>
            <option value="EN">🇬🇧 English (EN)</option>
            <option value="PT">🇵🇹 Português (PT)</option>
            <option value="JP">🇯🇵 日本語 (JP)</option>
            <option value="ZH">🇨🇳 中文 (ZH)</option>
            <option value="KO">🇰🇷 한국어 (KO)</option>
          </select>
          <input type="text" id="apiSearchInput" class="input-dark search-grow" placeholder="Card name (optional if Set or Rarity is chosen)..." />
          <input type="text" id="apiSetInput" class="input-dark" style="min-width:210px;" list="apiSetDatalist" placeholder="Select or type Set for full list..." />
          <datalist id="apiSetDatalist"></datalist>
          <button type="button" class="btn-neon" id="executeApiSearchBtn">Search</button>
          <button type="button" class="btn-secondary" id="clearApiSearchBtn" title="Clear all search filters">✕ Clear</button>
        </div>

        <div class="search-subbar" id="apiRefineSubbar">
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <div class="toggle-group" id="apiFinishQuickToggle" title="Quick filter by Foil / Non-Foil printing">
              <button type="button" class="toggle-opt active" data-api-finish="all">All</button>
              <button type="button" class="toggle-opt" data-api-finish="normal">Normal</button>
              <button type="button" class="toggle-opt" data-api-finish="foil">✦ Foil</button>
            </div>

            <select id="apiEraFilter" class="select-dark" title="Game-specific era / chapter filter">
              <option value="all">All Eras</option>
            </select>

            <select id="apiVariantFilter" class="select-dark" title="Game-specific rarity / treatment filter">
              <option value="all">All Versions / Rarities</option>
            </select>

            <select id="apiSortSelect" class="select-dark" title="Sort results">
              <option value="set_asc">Order in Set (1 → 999)</option>
              <option value="price_desc">Market Value: Highest (€ ↓)</option>
              <option value="price_asc">Market Value: Lowest (€ ↑)</option>
              <option value="date_asc">Release Date: Oldest First</option>
              <option value="date_desc">Release Date: Newest First</option>
              <option value="name_asc">Card Name (A → Z)</option>
            </select>
          </div>
          <span class="mono" style="font-size:11px; color:var(--neon);" id="apiResultCountBadge">Ready</span>
        </div>
      </div>

      <div id="apiSearchResults" class="api-grid">
        <div style="grid-column:1/-1; text-align:center; padding:44px 14px; font-size:12px; color:var(--text-dim);">
          Search by <strong>Card Name</strong>, select a <strong>Set</strong> for the complete list, or use the <strong>Normal / ✦ Foil</strong> toggle to find the exact version.
        </div>
      </div>

      <div id="photoSearchPanel" class="modal-body hidden">
        <div class="photo-scan-box">
          <div style="font-size:14px; font-weight:800;">Identify Card by Photo or Camera</div>
          <p style="font-size:12px; color:var(--text-muted); max-width:520px;">
            Take a photo with your camera or upload a card screenshot. We extract the card text/number automatically (via OCR) and search the live TCG API.
          </p>
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <input type="hidden" id="photoGameSelect" value="mtg" />
            <label class="btn-neon" style="display:inline-flex; align-items:center; cursor:pointer;">
              📷 Take Photo / Choose Image
              <input type="file" id="photoScanInput" accept="image/*" capture="environment" style="display:none;" />
            </label>
          </div>
          <img id="photoScanPreview" class="photo-preview-img hidden" alt="Card preview" />
          <div id="photoScanStatus" class="mono" style="font-size:11px; color:var(--neon);"></div>
          <div id="photoManualRefineRow" class="hidden" style="width:100%; max-width:520px; display:flex; gap:8px; flex-wrap:wrap;">
            <input type="text" id="photoDetectedQuery" class="input-dark search-grow" placeholder="Detected card name / number (edit if needed)..." />
            <button type="button" class="btn-neon" id="runPhotoQueryBtn">Search Live API</button>
          </div>
        </div>
      </div>

      <div id="manualCardForm" class="modal-body hidden">
        <div class="form-row-2">
          <div class="form-group">
            <label>Card Name *</label>
            <input type="text" id="manName" class="input-dark" placeholder="e.g. Sheoldred, the Apocalypse" />
          </div>
          <div class="form-group">
            <label>Set Name *</label>
            <input type="text" id="manSetName" class="input-dark" placeholder="e.g. Dominaria United" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>Set Code &amp; Collector Number</label>
            <div style="display:flex; gap:8px;">
              <input type="text" id="manSetCode" class="input-dark mono" style="width:90px;" placeholder="DMU" />
              <input type="text" id="manNumber" class="input-dark mono" style="flex:1;" placeholder="107" />
            </div>
          </div>
          <div class="form-group">
            <label>Rarity</label>
            <input type="text" id="manRarity" class="input-dark" placeholder="e.g. Common, Uncommon, Rare, Mythic" value="Mythic Rare" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>Finish / Version</label>
            <select id="manFinish" class="select-dark">
              <option value="Non-Foil">Non-Foil</option>
              <option value="Traditional Foil">Traditional Foil</option>
              <option value="Etched Foil">Etched Foil</option>
            </select>
          </div>
          <div class="form-group">
            <label>Language &amp; Condition</label>
            <div style="display:flex; gap:8px;">
              <select id="manLanguage" class="select-dark" style="flex:1;">
                <option value="EN">EN</option>
                <option value="PT">PT</option>
                <option value="JP">JP</option>
                <option value="ZH">ZH</option>
                <option value="KO">KO</option>
                <option value="ES">ES</option>
                <option value="FR">FR</option>
                <option value="DE">DE</option>
                <option value="IT">IT</option>
              </select>
              <select id="manCondition" class="select-dark" style="flex:1;">
                <option value="MT">MT</option>
                <option value="NM" selected>NM</option>
                <option value="EX">EX</option>
                <option value="GD">GD</option>
                <option value="LP">LP</option>
                <option value="PL">PL</option>
                <option value="PO">PO</option>
              </select>
            </div>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>Cardmarket Value (€ EUR)</label>
            <input type="number" step="0.01" id="manPriceEur" class="input-dark mono" placeholder="0.00" value="0.00" />
          </div>
          <div class="form-group">
            <label>Notes (Optional)</label>
            <input type="text" id="manNotes" class="input-dark" placeholder="e.g. Pulled from booster, double sleeved..." />
          </div>
        </div>

        <div class="form-group">
          <label>Card Image URL (Optional — paste image link or upload a photo)</label>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <input type="text" id="manImageUrl" class="input-dark" style="flex:1; min-width:200px;" placeholder="https://... (leave blank for automatic custom card frame)" />
            <label class="btn-secondary" style="display:inline-flex; align-items:center; cursor:pointer;">
              📁 Upload Image
              <input type="file" id="manImageFile" accept="image/*" style="display:none;" />
            </label>
          </div>
          <span id="manUploadStatus" class="mono" style="font-size:10px; color:var(--neon);"></span>
        </div>

        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:4px; flex-wrap:wrap;">
          <button type="button" class="btn-secondary" data-close="liveSearchModal">Cancel</button>
          <button type="button" class="btn-secondary" id="saveManualWishBtn" style="color:#facc15; border-color:rgba(250, 204, 21, 0.45);">★ Add to Wish List</button>
          <button type="button" class="btn-neon" id="saveManualCardBtn">+ Add to Collection</button>
        </div>
      </div>
    </div>
  </div>

  <!-- CREATE / EDIT BINDER MODAL -->
  <div id="newBinderModal" class="modal-backdrop hidden">
    <div class="modal-box sm">
      <div class="modal-head">
        <h3 style="font-size:16px; font-weight:800;" id="binderModalTitle">Create Custom Physical Binder</h3>
        <button class="btn-secondary" data-close="newBinderModal">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-row-2">
          <input type="hidden" id="newBinderGame" value="mtg" />
          <div class="form-group">
            <label>Total Sheets (2 pages/sheet)</label>
            <input type="number" id="newBinderSheets" class="input-dark mono" value="2" min="1" max="50" />
          </div>
        </div>

        <div class="form-group">
          <label>Binder Name *</label>
          <input type="text" id="newBinderName" class="input-dark" placeholder="e.g. Commander Staples, Mythic Vault..." />
        </div>

        <div class="form-group">
          <label>Spine Tag / Theme Subtitle (Optional)</label>
          <input type="text" id="newBinderSubtitle" class="input-dark" placeholder="e.g. Trade Binder, Foil Vault..." />
        </div>

        <div class="form-group">
          <label>Binder Cover &amp; Spine Color</label>
          <div class="color-swatch-row" id="binderColorSwatches">
            <button type="button" class="color-swatch-btn selected" data-bcolor="#99FFCC" style="background:#99FFCC;" title="Neon Emerald"></button>
            <button type="button" class="color-swatch-btn" data-bcolor="#18181f" style="background:#18181f;" title="Obsidian Black"></button>
            <button type="button" class="color-swatch-btn" data-bcolor="#c084fc" style="background:#c084fc;" title="Royal Purple"></button>
            <button type="button" class="color-swatch-btn" data-bcolor="#f97316" style="background:#f97316;" title="Inferno Orange"></button>
            <button type="button" class="color-swatch-btn" data-bcolor="#38bdf8" style="background:#38bdf8;" title="Deep Sapphire"></button>
            <button type="button" class="color-swatch-btn" data-bcolor="#facc15" style="background:#facc15;" title="Solar Gold"></button>
            <button type="button" class="color-swatch-btn" data-bcolor="#e4e4e7" style="background:#e4e4e7;" title="Arctic Silver"></button>
            <label style="display:inline-flex; align-items:center; gap:5px; font-size:11px; color:var(--text-muted); cursor:pointer; margin-left:4px;" title="Pick any custom hex color">
              <input type="color" id="binderCustomColorInput" value="#99FFCC" style="width:28px; height:28px; border:none; background:none; cursor:pointer;" />
              <span>Custom</span>
            </label>
          </div>
        </div>

        <div class="form-group">
          <label>Custom Cover Image (Upload Photo or Paste URL)</label>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <input type="text" id="binderCoverUrlInput" class="input-dark" style="flex:1; min-width:170px;" placeholder="https://... or upload an image" />
            <label class="btn-secondary" style="display:inline-flex; align-items:center; cursor:pointer; color:var(--neon);">
              🖼 Upload Cover
              <input type="file" id="binderCoverFileInput" accept="image/*" style="display:none;" />
            </label>
            <button type="button" class="btn-secondary hidden" id="clearBinderCoverBtn" style="color:var(--danger); padding:6px 9px;" title="Remove cover image">✕</button>
          </div>
          <div id="binderCoverPreviewWrap" class="hidden" style="margin-top:6px; position:relative; height:95px; border-radius:10px; overflow:hidden; border:1px solid var(--border);">
            <img id="binderCoverPreviewImg" style="width:100%; height:100%; object-fit:cover;" alt="Cover preview" />
          </div>
        </div>

        <div class="form-group">
          <label>Pocket Layout</label>
          <div class="grid-options" id="gridOptionsGroup">
            <button type="button" class="grid-choice" data-grid="2">
              <div style="font-weight:800; font-size:14px;">2×2</div>
              <div style="font-size:10px; color:var(--text-muted);">4-Pocket</div>
            </button>
            <button type="button" class="grid-choice selected" data-grid="3">
              <div style="font-weight:800; font-size:14px;">3×3</div>
              <div style="font-size:10px; color:var(--text-muted);">9-Pocket</div>
            </button>
            <button type="button" class="grid-choice" data-grid="4">
              <div style="font-weight:800; font-size:14px;">4×4</div>
              <div style="font-size:10px; color:var(--text-muted);">16-Pocket</div>
            </button>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:6px;">
          <button type="button" class="btn-secondary hidden" id="deleteBinderBtn" style="color:var(--danger);">Delete Binder</button>
          <div style="display:flex; gap:8px; margin-left:auto;">
            <button type="button" class="btn-secondary" data-close="newBinderModal">Cancel</button>
            <button type="button" class="btn-neon" id="createBinderConfirmBtn">Create Binder</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- AUTO-FILL BINDER MODAL -->
  <div id="autoFillBinderModal" class="modal-backdrop hidden">
    <div class="modal-box sm">
      <div class="modal-head">
        <h3 style="font-size:16px; font-weight:800;">⚡ Auto-Fill Empty Pockets</h3>
        <button type="button" class="btn-secondary" data-close="autoFillBinderModal">✕</button>
      </div>
      <div class="modal-body">
        <p style="font-size:12px; color:var(--text-muted);">Automatically place unassigned cards from your Vault into the empty slots of this binder (adds extra sheets automatically if needed).</p>
        <div class="form-group">
          <label>Filter by Set (Optional)</label>
          <select id="autoFillSetSelect" class="select-dark">
            <option value="all">All Sets in this Game</option>
          </select>
        </div>
        <div class="form-group">
          <label>Sort Order in Pockets</label>
          <select id="autoFillSortSelect" class="select-dark">
            <option value="set_num">Collector Number (001 → 999)</option>
            <option value="price_desc">Highest Value First (€ ↓)</option>
            <option value="name_asc">Card Name (A → Z)</option>
          </select>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:6px;">
          <button type="button" class="btn-secondary" data-close="autoFillBinderModal">Cancel</button>
          <button type="button" class="btn-neon" id="confirmAutoFillBinderBtn">Fill Empty Slots</button>
        </div>
      </div>
    </div>
  </div>

  <div id="cardDetailModal" class="modal-backdrop hidden">
    <div class="modal-box md">
      <div class="modal-body" id="cardDetailContent"></div>
    </div>
  </div>

  <div id="pocketPickerModal" class="modal-backdrop hidden">
    <div class="modal-box md">
      <div class="modal-head">
        <h3 style="font-size:15px; font-weight:800;" id="pocketPickerTitle">Select Card for Pocket</h3>
        <button class="btn-secondary" data-close="pocketPickerModal">✕</button>
      </div>
      <div id="pocketPickerList" class="api-grid" style="min-height:180px;"></div>
    </div>
  </div>

  <div id="newDeckModal" class="modal-backdrop hidden">
    <div class="modal-box sm">
      <div class="modal-head">
        <h3 style="font-size:16px; font-weight:800;">Create New Deck</h3>
        <button type="button" class="btn-secondary" data-close="newDeckModal">✕</button>
      </div>
      <div class="modal-body">
        <input type="hidden" id="newDeckGame" value="mtg" />
        <div class="form-group">
          <label>Deck Name</label>
          <input type="text" id="newDeckName" class="input-dark" placeholder="e.g. Rakdos Goblins Commander, Izzet Phoenix..." />
        </div>
        <div class="form-group">
          <label>Format / Target Size</label>
          <select id="newDeckFormat" class="select-dark">
            <option value="Commander (100)|100">MTG Commander / EDH (100 cards)</option>
            <option value="Standard / Modern (60)|60">60-Card Constructed (Standard / Modern / Pioneer)</option>
            <option value="Limited / Prerelease (40)|40">40-Card Prerelease / Draft</option>
          </select>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:6px;">
          <button type="button" class="btn-secondary" data-close="newDeckModal">Cancel</button>
          <button type="button" class="btn-neon" id="confirmCreateDeckBtn">Create Deck</button>
        </div>
      </div>
    </div>
  </div>

  <!-- ADD / EDIT MARKET LISTING MODAL -->
  <div id="marketListingModal" class="modal-backdrop hidden">
    <div class="modal-box sm">
      <div class="modal-head">
        <h3 style="font-size:16px; font-weight:800;" id="mktModalTitle">List Card for Sale</h3>
        <button type="button" class="btn-secondary" data-close="marketListingModal">✕</button>
      </div>
      <div class="modal-body">
        <input type="hidden" id="mktEditId" />

        <div class="form-group">
          <label>Quick-Pick from My Vault (Optional — auto-fills details)</label>
          <select id="mktVaultQuickPick" class="select-dark">
            <option value="">-- Enter manually or choose a card from your Vault --</option>
          </select>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>Card Name *</label>
            <input type="text" id="mktInputName" class="input-dark" placeholder="e.g. Lightning Bolt" />
          </div>
          <div class="form-group">
            <label>Set / Number</label>
            <input type="text" id="mktInputSet" class="input-dark" placeholder="e.g. LTR • #246" />
          </div>
        </div>

        <div class="form-row-2">
          <input type="hidden" id="mktInputGame" value="mtg" />
          <div class="form-group">
            <label>Listing Status</label>
            <select id="mktInputStatus" class="select-dark">
              <option value="listed">For Sale</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>Condition &amp; Language</label>
            <div style="display:flex; gap:8px;">
              <select id="mktInputCond" class="select-dark" style="flex:1;">
                <option value="MT">MT</option>
                <option value="NM" selected>NM</option>
                <option value="EX">EX</option>
                <option value="GD">GD</option>
                <option value="LP">LP</option>
              </select>
              <select id="mktInputLang" class="select-dark" style="flex:1;">
                <option value="EN" selected>EN</option>
                <option value="PT">PT</option>
                <option value="JP">JP</option>
                <option value="ZH">ZH</option>
                <option value="KO">KO</option>
                <option value="ES">ES</option>
                <option value="FR">FR</option>
                <option value="DE">DE</option>
                <option value="IT">IT</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Quantity</label>
            <input type="number" id="mktInputQty" class="input-dark mono" value="1" min="1" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>My Asking Price (€ EUR) *</label>
            <input type="number" step="0.01" id="mktInputPrice" class="input-dark mono" placeholder="0.00" />
          </div>
          <div class="form-group">
            <label>Cardmarket Trend (€) (Optional)</label>
            <input type="number" step="0.01" id="mktInputTrend" class="input-dark mono" placeholder="0.00" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label>Buy / Acquisition Cost (€) (Optional)</label>
            <input type="number" step="0.01" id="mktInputCost" class="input-dark mono" value="0.00" />
          </div>
          <div class="form-group">
            <label>Notes (Foil, First Ed, Buyer...)</label>
            <input type="text" id="mktInputNotes" class="input-dark" placeholder="e.g. Foil, sleeved" />
          </div>
        </div>

        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:6px;">
          <button type="button" class="btn-secondary" data-close="marketListingModal">Cancel</button>
          <button type="button" class="btn-neon" id="btnSaveMarketListing">Save Listing</button>
        </div>
      </div>
    </div>
  </div>
<script type="module" src="./js/pokemon/pokemonApi.js"></script>
  <!-- ==================== POKÉMON ADD CARD MODAL ==================== -->
  <div id="pkmnAddModal" class="modal-backdrop hidden">
    <div class="modal-box md">
      <div class="modal-head">
        <div>
          <h3 style="font-size:16px; font-weight:800; color:#facc15;">Add Pokémon Card (TCGdex)</h3>
          <p style="font-size:11px; color:var(--text-muted);">Search by Pokémon name (e.g. Charizard, Pikachu, Gengar, Umbreon)</p>
        </div>
        <button type="button" class="btn-secondary" id="closePkmnAddModalBtn">✕</button>
      </div>

      <div class="modal-body">
        <form id="pkmnSearchForm" style="display:flex; gap:8px;">
          <input type="text" id="pkmnSearchInput" class="input-dark search-grow" placeholder="Pokémon name..." autocomplete="off" />
          <select id="pkmnLangSelect" class="select-dark" style="width:90px;">
            <option value="en" selected>EN</option>
            <option value="pt">PT</option>
            <option value="ja">JP</option>
          </select>
          <button type="submit" class="btn-neon" style="background:#facc15; color:#09090b;">Search</button>
        </form>

        <div id="pkmnSearchStatus" class="mono" style="font-size:11px; color:var(--text-muted);"></div>

        <div id="pkmnSearchResults" class="api-grid" style="min-height:220px;"></div>
      </div>
    </div>
  </div>

  <script>
    // =========================================================================
    // SUPABASE CONFIGURATION (ZERO-EMAIL USERNAME AUTH + COMMUNITY PROFILES)
    // =========================================================================
    const SUPABASE_URL = 'https://rusycyzmtmrvcdebysxm.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_vblgTykU3e_snYvfatt4ng_XxtWOdb3';
    const USERNAME_DOMAIN = '@burningmana.local';

    const cleanSupabaseUrl = SUPABASE_URL.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
    const isSupabaseConfigured =
      cleanSupabaseUrl.startsWith('https://') &&
      SUPABASE_ANON_KEY.length > 15 &&
      Boolean(window.supabase);

    const sb = isSupabaseConfigured
      ? window.supabase.createClient(cleanSupabaseUrl, SUPABASE_ANON_KEY)
      : null;
    window.sb = sb;

    let currentUser = null;
    let authMode = 'login';
    let cloudSyncTimer = null;

    function normalizeUsername(raw) {
      return (raw || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
    }

    function usernameToInternalEmail(username) {
      return `${normalizeUsername(username)}${USERNAME_DOMAIN}`;
    }

    function extractDisplayUsername(userObj) {
      if (!userObj) return 'Local User';
      if (userObj.user_metadata?.username) return userObj.user_metadata.username;
      const mail = userObj.email || '';
      return mail.endsWith(USERNAME_DOMAIN) ? mail.slice(0, -USERNAME_DOMAIN.length) : mail;
    }

    const GAMES = {
      mtg: { id: 'mtg', name: 'Magic: The Gathering', short: 'MTG', cls: 'mtg', badgeCls: 'badge-mtg', color: '#c084fc', subtitle: 'Commander, Staples & Mythics' }
    };

    const GAME_FINISHES = {
      mtg: ['Non-Foil', 'Traditional Foil', 'Etched Foil', 'Surge Foil', 'Galaxy / Textured Foil', 'Borderless / Extended', 'Showcase / Retro']
    };

    // Strict Foil vs Non-Foil helper
    function isFoilFinish(finishStr) {
      const f = String(finishStr || '').trim().toLowerCase();
      if (!f || /^non[\s-]?foil$/i.test(f) || f === 'normal' || f === 'regular') return false;
      return /(foil|etched|surge|galaxy|textured|holo)/i.test(f);
    }

    function getOfficialRarityBadgeClass(game, rarityStr) {
      const r = (rarityStr || '').toLowerCase().trim();
      if (r.includes('mythic')) return 'rar-mtg-mythic';
      if (r.includes('rare')) return 'rar-mtg-rare';
      if (r.includes('uncommon')) return 'rar-mtg-uncommon';
      if (r.includes('special') || r.includes('bonus') || r.includes('timeshifted')) return 'rar-mtg-special';
      return 'rar-mtg-common';
    }

    const BASIC_RESOURCES = {
      mtg: [
        { name: 'Plains', colorTag: 'W', setCode: 'FDN', number: '272', cmc: 0, priceEur: 0.00, image: 'https://cards.scryfall.io/normal/front/4/e/4ef17ed4-a9b5-4b8e-b4cb-2ecb7e5898c3.jpg' },
        { name: 'Island', colorTag: 'U', setCode: 'FDN', number: '274', cmc: 0, priceEur: 0.00, image: 'https://cards.scryfall.io/normal/front/1/7/17e2b637-72b1-4457-aaba-66d51107be4c.jpg' },
        { name: 'Swamp', colorTag: 'B', setCode: 'FDN', number: '276', cmc: 0, priceEur: 0.00, image: 'https://cards.scryfall.io/normal/front/3/1/319bc1f0-ee42-44e5-b08b-735613ded2ba.jpg' },
        { name: 'Mountain', colorTag: 'R', setCode: 'FDN', number: '278', cmc: 0, priceEur: 0.00, image: 'https://cards.scryfall.io/normal/front/2/7/279df7e2-2a3b-464a-a7df-e91da28e3a8c.jpg' },
        { name: 'Forest', colorTag: 'G', setCode: 'FDN', number: '280', cmc: 0, priceEur: 0.00, image: 'https://cards.scryfall.io/normal/front/b/6/b69adddd-3626-45d6-8100-26cf1f314d00.jpg' },
        { name: 'Wastes', colorTag: 'C', setCode: 'CMM', number: '1055', cmc: 0, priceEur: 0.00, image: 'https://cards.scryfall.io/normal/front/8/d/8d479a83-16f7-425c-9873-b900f39ed620.jpg' }
      ]
    };

    const UNLIMITED_BASIC_NAMES = new Set([
      'plains', 'island', 'swamp', 'mountain', 'forest', 'wastes',
      'snow-covered plains', 'snow-covered island', 'snow-covered swamp', 'snow-covered mountain', 'snow-covered forest'
    ]);

    function isUnlimitedBasicResource(game, cardName) {
      const clean = (cardName || '').toLowerCase().trim();
      return UNLIMITED_BASIC_NAMES.has(clean);
    }

    const SUGGESTED_DECK_TEMPLATES = [
      {
        id: 'sug-mtg-goblins',
        game: 'mtg',
        styleTag: 'aggro',
        name: 'Rakdos Goblins Swarm',
        format: 'Commander (100)',
        targetCount: 100,
        notes: 'Aggressive Goblin tribal tokens, sacrifice synergies & burn finishers.',
        entries: [
          { name: 'The Great Goblin', setCode: 'LTR', number: '132', qty: 1, cmc: 3, priceEur: 0.45 },
          { name: 'Krenko, Mob Boss', setCode: 'JMP', number: '339', qty: 1, cmc: 4, priceEur: 3.80 },
          { name: 'Goblin Chieftain', setCode: 'M12', number: '138', qty: 1, cmc: 3, priceEur: 2.90 },
          { name: 'Goblin Warchief', setCode: 'DOM', number: '130', qty: 1, cmc: 3, priceEur: 0.65 },
          { name: 'Skirk Prospector', setCode: 'DOM', number: '144', qty: 1, cmc: 1, priceEur: 0.40 },
          { name: 'Goblin Matron', setCode: 'MH1', number: '129', qty: 1, cmc: 3, priceEur: 0.55 },
          { name: 'Muxus, Goblin Grandee', setCode: 'JMP', number: '24', qty: 1, cmc: 6, priceEur: 4.50 },
          { name: 'Pashalik Mons', setCode: 'MH1', number: '138', qty: 1, cmc: 3, priceEur: 1.90 },
          { name: 'Sol Ring', setCode: 'CMM', number: '410', qty: 1, cmc: 1, priceEur: 1.50 },
          { name: 'Arcane Signet', setCode: 'CMM', number: '367', qty: 1, cmc: 2, priceEur: 0.90 },
          { name: 'Command Tower', setCode: 'CMM', number: '419', qty: 1, cmc: 0, priceEur: 0.35 },
          { name: 'Swamp', setCode: 'FDN', number: '276', qty: 16, cmc: 0, priceEur: 0.00 },
          { name: 'Mountain', setCode: 'FDN', number: '278', qty: 18, cmc: 0, priceEur: 0.00 }
        ]
      },
      {
        id: 'sug-mtg-atraxa',
        game: 'mtg',
        styleTag: 'control',
        name: 'Atraxa Superfriends & Counters',
        format: 'Commander (100)',
        targetCount: 100,
        notes: '4-color Planeswalker & +1/+1 counter engine fueled by Proliferate.',
        entries: [
          { name: "Atraxa, Praetors' Voice", setCode: 'CMM', number: '314', qty: 1, cmc: 4, priceEur: 16.50 },
          { name: 'Doubling Season', setCode: 'WOT', number: '52', qty: 1, cmc: 5, priceEur: 34.00 },
          { name: 'Deepglow Skate', setCode: 'CMM', number: '84', qty: 1, cmc: 5, priceEur: 1.80 },
          { name: 'Evolution Sage', setCode: 'WAR', number: '159', qty: 1, cmc: 3, priceEur: 1.95 },
          { name: 'Flux Channeler', setCode: 'WAR', number: '52', qty: 1, cmc: 3, priceEur: 1.40 },
          { name: 'Teferi, Master of Time', setCode: 'M21', number: '75', qty: 1, cmc: 4, priceEur: 9.80 },
          { name: 'Sol Ring', setCode: 'CMM', number: '410', qty: 1, cmc: 1, priceEur: 1.50 },
          { name: 'Arcane Signet', setCode: 'CMM', number: '367', qty: 1, cmc: 2, priceEur: 0.90 },
          { name: 'Command Tower', setCode: 'CMM', number: '419', qty: 1, cmc: 0, priceEur: 0.35 }
        ]
      },
      {
        id: 'sug-mtg-yuriko',
        game: 'mtg',
        styleTag: 'aggro',
        name: 'Yuriko Ninja Topdeck Tempo',
        format: 'Commander (100)',
        targetCount: 100,
        notes: 'Unblockable creatures ninjutsu Yuriko in to flip high-CMC spells.',
        entries: [
          { name: "Yuriko, the Tiger's Shadow", setCode: 'CMM', number: '364', qty: 1, cmc: 3, priceEur: 2.60 },
          { name: 'Ornithopter', setCode: 'DMR', number: '233', qty: 1, cmc: 0, priceEur: 0.30 },
          { name: 'Changeling Outcast', setCode: 'MH1', number: '82', qty: 1, cmc: 1, priceEur: 0.90 },
          { name: 'Ingenious Infiltrator', setCode: 'MH1', number: '204', qty: 1, cmc: 4, priceEur: 1.60 },
          { name: 'Fallen Shinobi', setCode: 'MH1', number: '199', qty: 1, cmc: 5, priceEur: 1.90 },
          { name: 'Brainstorm', setCode: 'CMM', number: '79', qty: 1, cmc: 1, priceEur: 1.20 },
          { name: 'Counterspell', setCode: 'CMM', number: '81', qty: 1, cmc: 2, priceEur: 1.10 },
          { name: 'Temporal Trespass', setCode: 'FRF', number: '55', qty: 1, cmc: 11, priceEur: 8.50 }
        ]
      },
      {
        id: 'sug-mtg-lathril',
        game: 'mtg',
        styleTag: 'aggro',
        name: 'Lathril Golgari Elfball',
        format: 'Commander (100)',
        targetCount: 100,
        notes: 'Flood the board with Elf tokens and drain the table for 10 life at a time.',
        entries: [
          { name: 'Lathril, Blade of the Elves', setCode: 'KHC', number: '1', qty: 1, cmc: 4, priceEur: 3.20 },
          { name: 'Elvish Archdruid', setCode: 'FDN', number: '219', qty: 1, cmc: 3, priceEur: 1.40 },
          { name: 'Priest of Titania', setCode: 'MH3', number: '286', qty: 1, cmc: 2, priceEur: 2.50 },
          { name: 'Marwyn, the Nurturer', setCode: 'CMM', number: '303', qty: 1, cmc: 3, priceEur: 2.10 },
          { name: 'Beast Whisperer', setCode: 'RVR', number: '133', qty: 1, cmc: 4, priceEur: 2.40 },
          { name: 'Craterhoof Behemoth', setCode: 'AVR', number: '172', qty: 1, cmc: 8, priceEur: 24.00 },
          { name: 'Sol Ring', setCode: 'CMM', number: '410', qty: 1, cmc: 1, priceEur: 1.50 }
        ]
      },
      {
        id: 'sug-mtg-elves',
        game: 'mtg',
        styleTag: 'aggro',
        name: 'Mono-Green Elves & Stompy',
        format: 'Standard / Modern (60)',
        targetCount: 60,
        notes: 'Fast mana ramp into massive overrun finishers.',
        entries: [
          { name: 'Llanowar Elves', setCode: 'FDN', number: '227', qty: 4, cmc: 1, priceEur: 0.25 },
          { name: 'Elvish Mystic', setCode: 'CMM', number: '284', qty: 4, cmc: 1, priceEur: 0.45 },
          { name: 'Elvish Archdruid', setCode: 'FDN', number: '219', qty: 4, cmc: 3, priceEur: 1.40 },
          { name: 'Ezuri, Renegade Leader', setCode: 'DDU', number: '1', qty: 2, cmc: 3, priceEur: 5.50 },
          { name: 'Craterhoof Behemoth', setCode: 'AVR', number: '172', qty: 2, cmc: 8, priceEur: 24.00 },
          { name: 'Collected Company', setCode: 'DTK', number: '177', qty: 4, cmc: 4, priceEur: 6.80 },
          { name: 'Forest', setCode: 'FDN', number: '280', qty: 20, cmc: 0, priceEur: 0.00 }
        ]
      },
      {
        id: 'sug-mtg-dimir',
        game: 'mtg',
        styleTag: 'control',
        name: 'Dimir Reanimator & Control',
        format: 'Standard / Modern (60)',
        targetCount: 60,
        notes: 'Counterspells, graveyard setup & cheat huge threats into play.',
        entries: [
          { name: 'The One Ring', setCode: 'LTR', number: '246', qty: 2, cmc: 4, priceEur: 74.90 },
          { name: 'Counterspell', setCode: 'CMM', number: '81', qty: 4, cmc: 2, priceEur: 1.10 },
          { name: 'Fatal Push', setCode: '2XM', number: '93', qty: 4, cmc: 1, priceEur: 2.20 },
          { name: 'Reanimate', setCode: 'OTP', number: '18', qty: 4, cmc: 1, priceEur: 6.50 },
          { name: 'Archon of Cruelty', setCode: 'MH2', number: '75', qty: 3, cmc: 8, priceEur: 11.50 },
          { name: 'Island', setCode: 'FDN', number: '274', qty: 12, cmc: 0, priceEur: 0.00 },
          { name: 'Swamp', setCode: 'FDN', number: '276', qty: 10, cmc: 0, priceEur: 0.00 }
        ]
      },
      {
        id: 'sug-mtg-burn',
        game: 'mtg',
        styleTag: 'aggro',
        name: 'Boros Burn & Prowess',
        format: 'Standard / Modern (60)',
        targetCount: 60,
        notes: 'Count to 20 as fast as possible with Monastery Swiftspear & Lightning Bolt.',
        entries: [
          { name: 'Monastery Swiftspear', setCode: 'BRO', number: '144', qty: 4, cmc: 1, priceEur: 0.90 },
          { name: 'Goblin Guide', setCode: '2XM', number: '127', qty: 4, cmc: 1, priceEur: 4.50 },
          { name: 'Lightning Bolt', setCode: 'CLU', number: '141', qty: 4, cmc: 1, priceEur: 1.40 },
          { name: 'Lava Spike', setCode: 'UMA', number: '136', qty: 4, cmc: 1, priceEur: 2.10 },
          { name: 'Boros Charm', setCode: 'OTP', number: '38', qty: 4, cmc: 2, priceEur: 2.80 },
          { name: 'Mountain', setCode: 'FDN', number: '278', qty: 18, cmc: 0, priceEur: 0.00 }
        ]
      },
      {
        id: 'sug-mtg-affinity',
        game: 'mtg',
        styleTag: 'control',
        name: 'Azorius Artifacts & Affinity',
        format: 'Standard / Modern (60)',
        targetCount: 60,
        notes: 'Zero-cost artifacts power out huge constructs and Thoughtcast draw.',
        entries: [
          { name: 'Ornithopter', setCode: 'DMR', number: '233', qty: 4, cmc: 0, priceEur: 0.30 },
          { name: 'Memnite', setCode: 'SOM', number: '174', qty: 4, cmc: 0, priceEur: 2.90 },
          { name: 'Thought Monitor', setCode: 'MH2', number: '71', qty: 4, cmc: 7, priceEur: 1.60 },
          { name: 'Urza, Lord High Artificer', setCode: 'CMM', number: '130', qty: 2, cmc: 4, priceEur: 13.50 },
          { name: 'Shadowspear', setCode: 'THB', number: '236', qty: 2, cmc: 1, priceEur: 22.00 },
          { name: 'Island', setCode: 'FDN', number: '274', qty: 14, cmc: 0, priceEur: 0.00 }
        ]
      }
    ];

    const LANGUAGE_FLAGS = [
      {
        code: 'EN',
        label: 'English',
        svg: `<svg class="flag-svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" stroke-width="7"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="4"/><path d="M30,0 V40 M0,20 H60" stroke="#fff" stroke-width="11"/><path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="6"/></svg>`
      },
      {
        code: 'PT',
        label: 'Português',
        svg: `<svg class="flag-svg" viewBox="0 0 60 40"><rect width="24" height="40" fill="#006600"/><rect x="24" width="36" height="40" fill="#FF0000"/><circle cx="24" cy="20" r="7" fill="#FFCC00"/><circle cx="24" cy="20" r="4.5" fill="#fff"/></svg>`
      },
      {
        code: 'JP',
        label: '日本語 (JP)',
        svg: `<svg class="flag-svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#ffffff"/><circle cx="30" cy="20" r="10" fill="#BC002D"/></svg>`
      },
      {
        code: 'ZH',
        label: '中文 (Chinese)',
        svg: `<svg class="flag-svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#DE2910"/><polygon points="12,5 13.8,10.5 19.5,10.5 14.9,13.8 16.6,19.2 12,15.9 7.4,19.2 9.1,13.8 4.5,10.5 10.2,10.5" fill="#FFDE00"/></svg>`
      },
      {
        code: 'KO',
        label: '한국어 (Korean)',
        svg: `<svg class="flag-svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#ffffff"/><circle cx="30" cy="20" r="9" fill="#CD2E3A"/><path d="M21,20 A9,9 0 0,0 39,20 A4.5,4.5 0 0,0 30,20 A4.5,4.5 0 0,1 21,20 Z" fill="#0047A0"/></svg>`
      },
      {
        code: 'ES',
        label: 'Español',
        svg: `<svg class="flag-svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#AA151B"/><rect y="10" width="60" height="20" fill="#F1BF00"/></svg>`
      },
      {
        code: 'FR',
        label: 'Français',
        svg: `<svg class="flag-svg" viewBox="0 0 60 40"><rect width="20" height="40" fill="#002395"/><rect x="20" width="20" height="40" fill="#ffffff"/><rect x="40" width="20" height="40" fill="#ED2939"/></svg>`
      },
      {
        code: 'DE',
        label: 'Deutsch',
        svg: `<svg class="flag-svg" viewBox="0 0 60 40"><rect width="60" height="13.3" fill="#000000"/><rect y="13.3" width="60" height="13.4" fill="#DD0000"/><rect y="26.7" width="60" height="13.3" fill="#FFCE00"/></svg>`
      },
      {
        code: 'IT',
        label: 'Italiano',
        svg: `<svg class="flag-svg" viewBox="0 0 60 40"><rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#ffffff"/><rect x="40" width="20" height="40" fill="#CE2B37"/></svg>`
      }
    ];

    function handleSmartCardImgError(imgEl, fallbackSvg) {
      imgEl.onerror = null;
      imgEl.src = fallbackSvg;
    }

    function getLanguageFlagObj(code) {
      return LANGUAGE_FLAGS.find(l => l.code === (code || 'EN')) || LANGUAGE_FLAGS[0];
    }

    const GAME_ERAS = {
      mtg: [
        { value: 'all', label: 'All MTG Eras' },
        { value: 'mtg_recent', label: 'Modern Horizons / Recent (2021–Present)' },
        { value: 'mtg_modern', label: 'Modern Frame Era (2003–2020)' },
        { value: 'mtg_old', label: 'Old Border / Pre-Modern (1993–2003)' }
      ]
    };

    const GAME_CARD_TYPES = {
      mtg: [
        { value: 'all', label: 'All MTG Rarities & Frames' },
        { value: 'nonfoil', label: 'Regular / Non-Foil' },
        { value: 'foil', label: 'Foil / Etched Foil' },
        { value: 'borderless', label: 'Borderless / Extended Art' },
        { value: 'showcase', label: 'Showcase / Retro Frame' },
        { value: 'mythic', label: 'Mythic Rare' },
        { value: 'rare', label: 'Rare' },
        { value: 'uncommon_common', label: 'Uncommon / Common' }
      ],
      all: [
        { value: 'all', label: 'All Versions' },
        { value: 'foil', label: 'Foil / Etched Foil' },
        { value: 'regular', label: 'Regular / Non-Foil' }
      ]
    };

    function populateGameFilterDropdowns(gameKey) {
      const eraSel = document.getElementById('apiEraFilter');
      if (eraSel) {
        const eras = GAME_ERAS[gameKey] || GAME_ERAS.mtg;
        eraSel.innerHTML = eras.map(e => `<option value="${e.value}">${e.label}</option>`).join('');
        eraSel.value = 'all';
      }
      populateGameVariantSelect('apiVariantFilter', gameKey, false);
    }

    function populateGameVariantSelect(selectId, gameKey, keepValue = false) {
      const sel = document.getElementById(selectId);
      if (!sel) return;
      const prev = sel.value;
      const opts = GAME_CARD_TYPES[gameKey] || GAME_CARD_TYPES.all;
      sel.innerHTML = opts.map(o => `<option value="${o.value}">${o.label}</option>`).join('');
      if (keepValue && opts.some(o => o.value === prev)) sel.value = prev;
      else sel.value = 'all';
    }

    function cardMatchesGameVariant(card, gameKey, variantVal) {
      if (!variantVal || variantVal === 'all') return true;
      const cardIsFoil = isFoilFinish(card.finish) || Boolean(card.isFoilVersion);
      const blob = ` ${card.name || ''} ${card.rarity || ''} ${card.variantLabel || ''} ${(card.frameEffects || []).join(' ')} `.toLowerCase();
      if (gameKey === 'mtg') {
        if (variantVal === 'nonfoil') return !cardIsFoil;
        if (variantVal === 'foil') return cardIsFoil;
        if (variantVal === 'borderless') return /borderless|extended/i.test(blob);
        if (variantVal === 'showcase') return /showcase|retro|old frame|frame/i.test(blob);
        if (variantVal === 'mythic') return /mythic/i.test(blob);
        if (variantVal === 'rare') return / rare /i.test(blob) && !/mythic/i.test(blob);
        if (variantVal === 'uncommon_common') return /uncommon|common/i.test(blob);
      } else {
        if (variantVal === 'foil') return cardIsFoil;
        if (variantVal === 'regular') return !cardIsFoil;
      }
      return true;
    }

    function matchesEraFilter(releaseDateStr, eraFilter) {
      if (!eraFilter || eraFilter === 'all') return true;
      if (!releaseDateStr) return true;
      const year = parseInt(String(releaseDateStr).slice(0, 4), 10);
      if (isNaN(year)) return true;

      if (eraFilter === 'mtg_recent') return year >= 2021;
      if (eraFilter === 'mtg_modern') return year >= 2003 && year <= 2020;
      if (eraFilter === 'mtg_old') return year >= 1993 && year <= 2002;

      return true;
    }

    function parseCollectorNumeric(numStr) {
      if (!numStr) return 999999;
      const clean = String(numStr).split('/')[0].replace(/[^0-9]/g, '');
      const n = parseInt(clean, 10);
      return isNaN(n) ? 999999 : n;
    }

    function makeFallbackCardArt(game, name, setCode, number, rarity) {
      const meta = GAMES[game] || GAMES.mtg;
      const safeName = (name || 'Card').replace(/&/g, '&amp;').replace(/</g, '&lt;').slice(0, 26);
      const safeRarity = (rarity || 'Chase').replace(/&/g, '&amp;').replace(/</g, '&lt;').slice(0, 22);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420">
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#18181f"/><stop offset="100%" stop-color="#09090b"/></linearGradient></defs>
        <rect width="300" height="420" rx="18" fill="url(#bg)"/>
        <rect x="12" y="12" width="276" height="396" rx="14" fill="none" stroke="${meta.color}" stroke-width="2.5" stroke-opacity="0.7"/>
        <circle cx="150" cy="185" r="76" fill="${meta.color}" fill-opacity="0.1"/>
        <text x="150" y="192" text-anchor="middle" fill="${meta.color}" font-family="monospace" font-size="22" font-weight="bold">${meta.short}</text>
        <text x="62" y="39" text-anchor="middle" fill="${meta.color}" font-family="monospace" font-size="11" font-weight="bold">${(setCode || meta.short).slice(0, 6)}</text>
        <text x="274" y="39" text-anchor="end" fill="#a1a1aa" font-family="monospace" font-size="11">#${(number || '1').slice(0, 10)}</text>
        <rect x="22" y="308" width="256" height="86" rx="10" fill="#121216" stroke="#272732"/>
        <text x="150" y="338" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="bold">${safeName}</text>
        <text x="150" y="362" text-anchor="middle" fill="#99FFCC" font-family="monospace" font-size="11">${safeRarity}</text>
      </svg>`;
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    function compressBinderCoverImage(file) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            const maxW = 720;
            const scale = Math.min(1, maxW / img.width);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.8));
          };
          img.onerror = () => resolve(ev.target.result);
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    let activeTab = 'collection';
    let activeGame = 'mtg';
    let collectionExpanded = false;
    let collectionLooseOnly = false;
    let collectionTradeOnly = false;
    let apiQuickFinishFilter = 'all';
    let pageSearchFinishFilter = 'all';

    let binderGameTab = 'all';
    let binderViewSubMode = 'library';
    let editingBinderId = null;
    let selectedBinderColor = '#99FFCC';
    let uploadedBinderCoverDataUrl = '';
    let pendingSwapSlot = null;

    let layoutMode = 'grid';
    let activeBinderId = 'binder-mtg';
    let currentSpreadIndex = 0;
    let pendingPocketSlot = null;
    let selectedNewGridSize = 3;
    let uploadedManualDataUrl = '';
    let marketActiveGame = 'mtg';
    let marketFeedItems = [];
    let suggestedShuffleSeed = 0;

    const DEFAULT_CARDS = [
      { id: 'c-2', game: 'mtg', apiSource: 'scryfall', apiId: 'ltr-246', name: 'The One Ring', setName: 'The Lord of the Rings: Tales of Middle-earth', setCode: 'LTR', number: '246', rarity: 'Mythic Rare', finish: 'Traditional Foil', language: 'EN', condition: 'NM', qty: 1, priceEur: 74.90, typeLine: 'Legendary Artifact • {4}', cmc: 4, artist: 'Veko', notes: '', binderId: 'binder-mtg', forTrade: false, featuredShowcase: true, image: 'https://cards.scryfall.io/normal/front/d/5/d5806e68-1054-458e-866d-1f2470f682b2.jpg' },
    ];

    const DEFAULT_BINDERS = [
      { id: 'binder-mtg', game: 'mtg', name: 'MTG Commander & Mythics', subtitle: 'EDH Staples & Reserve', color: '#c084fc', coverImage: '', gridSize: 3, totalPages: 4, slots: { 0: 'c-2' } },
    ];

    const DEFAULT_WISHLISTS = [
      { id: 'wl-default', name: 'Main Wish List' }
    ];
    const DEFAULT_WISHLIST = [];
    const DEFAULT_DECKS = [];
    const DEFAULT_COMMUNITY_SETTINGS = {
      bio: '',
      tradeBinderId: '',
      shareWishlists: true,
      shareMarketListings: true
    };

    let cards = JSON.parse(localStorage.getItem('bm_dex_pc_cards_v2')) || DEFAULT_CARDS;
    let binders = JSON.parse(localStorage.getItem('bm_dex_pc_binders_v2')) || DEFAULT_BINDERS;
    let wishlists = JSON.parse(localStorage.getItem('bm_dex_pc_wishlists_meta_v1')) || DEFAULT_WISHLISTS;
    let wishlist = JSON.parse(localStorage.getItem('bm_dex_pc_wishlist_v1')) || DEFAULT_WISHLIST;
    let decks = JSON.parse(localStorage.getItem('bm_dex_pc_decks_v1')) || DEFAULT_DECKS;
    let marketListings = JSON.parse(localStorage.getItem('bm_dex_pc_market_v1')) || [];
    let communitySettings = JSON.parse(localStorage.getItem('bm_dex_pc_comm_settings_v1')) || { ...DEFAULT_COMMUNITY_SETTINGS };
    let communityProfiles = [];
    let activeWishListId = 'wl-default';

    function ensureWishListsIntegrity() {
      if (!Array.isArray(wishlists) || !wishlists.length) {
        wishlists = [{ id: 'wl-default', name: 'Main Wish List' }];
      }
      const validIds = new Set(wishlists.map(l => l.id));
      const fallbackId = wishlists[0].id;
      if (activeWishListId !== 'all' && !validIds.has(activeWishListId)) {
        activeWishListId = fallbackId;
      }
      wishlist.forEach(w => {
        if (!w.listId || !validIds.has(w.listId)) w.listId = fallbackId;
      });
    }

    function keepOnlyMtg() {
      const isMtg = (x) => !x || !x.game || x.game === 'mtg';
      cards = (cards || []).filter(isMtg);
      binders = (binders || []).filter(isMtg);
      wishlist = (wishlist || []).filter(isMtg);
      decks = (decks || []).filter(isMtg);
      marketListings = (marketListings || []).filter(isMtg);
      [cards, binders, wishlist, decks, marketListings].forEach(list => list.forEach(x => { x.game = 'mtg'; }));
      ensureWishListsIntegrity();
    }
    keepOnlyMtg();

    let marketSubTab = 'radar';
    let deckFilterGame = 'mtg';
    let deckLibraryBrowseMode = 'my';
    let deckViewSubMode = 'library';
    let activeDeckId = '';
    let deckAddSource = 'vault';
    let wishFilterGame = 'mtg';
    let addModalDestination = 'collection';

    function getCardAllocations(card) {
      const allocs = [];
      if (card.forTrade) {
        allocs.push({ type: 'trade', label: '⇄ For Trade' });
      }
      const binder = binders.find(b => b.id === card.binderId);
      if (binder) {
        allocs.push({ type: 'binder', label: `Binder: ${binder.name}` });
      }
      const matchingDecks = decks.filter(d =>
        d.game === card.game &&
        (d.entries || []).some(e => (e.name || '').toLowerCase().trim() === (card.name || '').toLowerCase().trim())
      );
      matchingDecks.forEach(d => {
        const entry = d.entries.find(e => (e.name || '').toLowerCase().trim() === (card.name || '').toLowerCase().trim());
        allocs.push({ type: 'deck', label: `${entry ? entry.qty + '× ' : ''}in ${d.name}` });
      });
      return allocs;
    }

    // ==================== DECK CARD HOVER PREVIEW ENGINE ====================
    const _deckHoverImageCache = {};
    let _activeHoverKey = '';

    function positionDeckHoverTooltip(clientX, clientY) {
      const tip = document.getElementById('deckCardHoverTooltip');
      if (!tip || tip.classList.contains('hidden')) return;
      const pad = 16;
      const tipW = 225;
      const tipH = 355;
      let left = clientX + pad;
      let top = clientY - 40;
      if (left + tipW > window.innerWidth - 10) left = clientX - tipW - pad;
      if (top + tipH > window.innerHeight - 10) top = window.innerHeight - tipH - 10;
      if (top < 10) top = 10;
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
    }

    async function resolveLiveCardImageForHover(game, name, setCode, number, fallbackImg) {
      const cacheKey = `${game}:${(name || '').toLowerCase().trim()}`;
      if (_deckHoverImageCache[cacheKey]) return _deckHoverImageCache[cacheKey];

      const basicMatch = (BASIC_RESOURCES[game] || []).find(b => b.name.toLowerCase() === (name || '').toLowerCase().trim());
      if (basicMatch?.image) {
        _deckHoverImageCache[cacheKey] = basicMatch.image;
        return basicMatch.image;
      }

      const inVault = cards.find(c => c.game === game && (c.name || '').toLowerCase().trim() === (name || '').toLowerCase().trim() && c.image && !c.image.startsWith('data:image/svg+xml'));
      if (inVault) {
        _deckHoverImageCache[cacheKey] = inVault.image;
        return inVault.image;
      }

      try {
        if (game === 'mtg') {
          const res = await fetch(`https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(name)}`);
          if (res.ok) {
            const d = await res.json();
            const url = d.image_uris?.normal || d.card_faces?.[0]?.image_uris?.normal;
            if (url) {
              _deckHoverImageCache[cacheKey] = url;
              return url;
            }
          }
        }
      } catch (e) {}

      return fallbackImg;
    }

    async function showDeckCardHoverTooltip(rowEl, clientX, clientY) {
      const game = rowEl.dataset.hoverGame || 'mtg';
      const name = rowEl.dataset.hoverName || '';
      const setCode = rowEl.dataset.hoverSet || '';
      const number = rowEl.dataset.hoverNum || '';
      const price = Number(rowEl.dataset.hoverPrice || 0);
      const rawImg = rowEl.dataset.hoverImg || '';
      const fallbackImg = makeFallbackCardArt(game, name, setCode, number, 'Deck Card');

      const hoverKey = `${game}:${name}:${setCode}:${number}`;
      _activeHoverKey = hoverKey;

      const tip = document.getElementById('deckCardHoverTooltip');
      const imgEl = document.getElementById('deckTooltipImg');
      document.getElementById('deckTooltipName').textContent = name;
      document.getElementById('deckTooltipPrice').textContent = isUnlimitedBasicResource(game, name) ? 'Basic' : (price > 0 ? `€${price.toFixed(2)}` : '');
      document.getElementById('deckTooltipSub').textContent = `${GAMES[game]?.short || ''} • ${setCode} #${number}`;

      const hasRealImg = rawImg && !rawImg.startsWith('data:image/svg+xml');
      imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = fallbackImg; };
      imgEl.src = hasRealImg ? rawImg : (_deckHoverImageCache[`${game}:${name.toLowerCase().trim()}`] || fallbackImg);

      tip.classList.remove('hidden');
      positionDeckHoverTooltip(clientX, clientY);

      if (!hasRealImg) {
        const resolved = await resolveLiveCardImageForHover(game, name, setCode, number, fallbackImg);
        if (_activeHoverKey === hoverKey && !tip.classList.contains('hidden')) {
          imgEl.src = resolved;
          const deck = decks.find(d => d.id === activeDeckId);
          const entry = deck?.entries?.find(e => e.name === name);
          if (entry && resolved && !resolved.startsWith('data:image/svg+xml')) {
            entry.image = resolved;
          }
        }
      }
    }

    function hideDeckCardHoverTooltip() {
      _activeHoverKey = '';
      document.getElementById('deckCardHoverTooltip')?.classList.add('hidden');
    }

    document.addEventListener('mouseover', (e) => {
      const hoverTarget = e.target.closest('[data-hover-name]');
      if (hoverTarget) showDeckCardHoverTooltip(hoverTarget, e.clientX, e.clientY);
    });
    document.addEventListener('mousemove', (e) => {
      if (_activeHoverKey) positionDeckHoverTooltip(e.clientX, e.clientY);
    });
    document.addEventListener('mouseout', (e) => {
      const hoverTarget = e.target.closest('[data-hover-name]');
      if (hoverTarget && !hoverTarget.contains(e.relatedTarget)) hideDeckCardHoverTooltip();
    });

    // ==================== CLOUD SYNC ENGINE (PRIVATE VAULT + COMMUNITY PROFILE) ====================
    function updateCloudBadge(text, isOk = true) {
      const badge = document.getElementById('cloudSyncBadge');
      if (!badge) return;
      badge.textContent = text;
      badge.style.color = isOk ? 'var(--neon)' : '#facc15';
    }

    function buildMyCommunityPayload() {
      const username = extractDisplayUsername(currentUser);
      const tradeMap = new Map();

      // 1. Individually marked "For Trade" cards
      cards.filter(c => c.forTrade).forEach(c => {
        const key = `${c.name}|${c.setCode}|${c.number}|${c.finish || 'Non-Foil'}`;
        tradeMap.set(key, {
          name: c.name,
          setName: c.setName,
          setCode: c.setCode,
          number: c.number,
          finish: c.finish || 'Non-Foil',
          condition: c.condition || 'NM',
          language: c.language || 'EN',
          qty: c.qty || 1,
          priceEur: Number(c.priceEur || 0),
          image: c.image || ''
        });
      });

      // 2. Cards inside the selected Trade Binder (if any)
      if (communitySettings.tradeBinderId) {
        const tb = binders.find(b => b.id === communitySettings.tradeBinderId);
        if (tb && tb.slots) {
          Object.values(tb.slots).forEach(cid => {
            const c = cards.find(x => x.id === cid);
            if (!c) return;
            const key = `${c.name}|${c.setCode}|${c.number}|${c.finish || 'Non-Foil'}`;
            if (!tradeMap.has(key)) {
              tradeMap.set(key, {
                name: c.name,
                setName: c.setName,
                setCode: c.setCode,
                number: c.number,
                finish: c.finish || 'Non-Foil',
                condition: c.condition || 'NM',
                language: c.language || 'EN',
                qty: c.qty || 1,
                priceEur: Number(c.priceEur || 0),
                image: c.image || ''
              });
            }
          });
        }
      }

      // 3. Active "For Sale" Market Listings (if enabled)
      if (communitySettings.shareMarketListings !== false) {
        marketListings.filter(m => m.status === 'listed').forEach(m => {
          const key = `mkt|${m.name}|${m.setLabel || ''}`;
          tradeMap.set(key, {
            name: m.name,
            setName: m.setLabel || 'Market Listing',
            setCode: 'SALE',
            number: '',
            finish: m.notes || 'For Sale',
            condition: m.condition || 'NM',
            language: m.language || 'EN',
            qty: m.qty || 1,
            priceEur: Number(m.askingPrice || 0),
            image: m.image || ''
          });
        });
      }

      const featuredPulls = cards
        .filter(c => c.featuredShowcase)
        .slice(0, 6)
        .map(c => ({
          name: c.name,
          setName: c.setName,
          setCode: c.setCode,
          number: c.number,
          finish: c.finish || 'Non-Foil',
          rarity: c.rarity || 'Rare',
          priceEur: Number(c.priceEur || 0),
          image: c.image || ''
        }));

      const sharedWishlists = communitySettings.shareWishlists !== false
        ? wishlists.map(wl => ({
            id: wl.id,
            name: wl.name,
            items: wishlist
              .filter(w => w.listId === wl.id)
              .map(w => ({
                name: w.name,
                setName: w.setName,
                setCode: w.setCode,
                number: w.number,
                finish: w.finish || 'Non-Foil',
                priceEur: Number(w.priceEur || 0),
                image: w.image || ''
              }))
          }))
        : [];

      return {
        username,
        bio: (communitySettings.bio || '').trim(),
        featured_pulls: featuredPulls,
        trade_cards: Array.from(tradeMap.values()),
        shared_wishlists: sharedWishlists
      };
    }

    async function pushCommunityProfileToSupabase(showAlertOnDone = false) {
      if (!sb || !currentUser) {
        if (showAlertOnDone) alert('Sign in with your Cloud account to publish your profile to the Community.');
        return;
      }
      const payload = buildMyCommunityPayload();
      const { error } = await sb
        .from('community_profiles')
        .upsert({
          user_id: currentUser.id,
          username: payload.username,
          bio: payload.bio,
          featured_pulls: payload.featured_pulls,
          trade_cards: payload.trade_cards,
          shared_wishlists: payload.shared_wishlists,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id' });

      if (error) {
        console.warn('Community profile sync warning (ensure community_profiles table exists):', error.message);
        if (showAlertOnDone) {
          alert(`Could not publish profile yet: ${error.message}\n\nMake sure you ran the community_profiles SQL script in Supabase!`);
        }
      } else {
        await fetchCommunityProfiles();
        if (showAlertOnDone) {
          alert(`Published @${payload.username} to the Community (${payload.trade_cards.length} trade cards, ${payload.featured_pulls.length} showcase pulls)!`);
        }
      }
    }

    async function fetchCommunityProfiles() {
      if (!sb || !currentUser) {
        communityProfiles = [];
        updateCommunityMatchBadge();
        return;
      }
      try {
        const { data, error } = await sb
          .from('community_profiles')
          .select('*')
          .order('updated_at', { ascending: false });

        if (!error && Array.isArray(data)) {
          communityProfiles = data;
          updateCommunityMatchBadge();
          if (activeTab === 'community') renderCommunityView();
        }
      } catch (e) {
        console.warn('Community fetch error:', e);
      }
    }

    async function loadVaultFromSupabase(userId) {
      if (!sb || !userId) {
        renderAll();
        return;
      }
      updateCloudBadge('☁ Syncing...');
      try {
        const { data, error } = await sb
          .from('user_vaults')
          .select('vault_data')
          .eq('user_id', userId)
          .maybeSingle();

        if (error) {
          console.error('Supabase load error:', error);
          updateCloudBadge('⚠ Cloud Error', false);
          renderAll();
          return;
        }

        if (data && data.vault_data && Array.isArray(data.vault_data.cards)) {
          cards = data.vault_data.cards;
          binders = Array.isArray(data.vault_data.binders) ? data.vault_data.binders : DEFAULT_BINDERS;
          wishlists = Array.isArray(data.vault_data.wishlists) && data.vault_data.wishlists.length ? data.vault_data.wishlists : DEFAULT_WISHLISTS;
          wishlist = Array.isArray(data.vault_data.wishlist) ? data.vault_data.wishlist : [];
          decks = Array.isArray(data.vault_data.decks) ? data.vault_data.decks : [];
          marketListings = Array.isArray(data.vault_data.marketListings) ? data.vault_data.marketListings : [];
          if (data.vault_data.communitySettings) {
            communitySettings = { ...DEFAULT_COMMUNITY_SETTINGS, ...data.vault_data.communitySettings };
          }
          keepOnlyMtg();
          localStorage.setItem('bm_dex_pc_cards_v2', JSON.stringify(cards));
          localStorage.setItem('bm_dex_pc_binders_v2', JSON.stringify(binders));
          localStorage.setItem('bm_dex_pc_wishlists_meta_v1', JSON.stringify(wishlists));
          localStorage.setItem('bm_dex_pc_wishlist_v1', JSON.stringify(wishlist));
          localStorage.setItem('bm_dex_pc_decks_v1', JSON.stringify(decks));
          localStorage.setItem('bm_dex_pc_market_v1', JSON.stringify(marketListings));
          localStorage.setItem('bm_dex_pc_comm_settings_v1', JSON.stringify(communitySettings));
          updateCloudBadge('☁ Cloud Synced');
          await pushCommunityProfileToSupabase(false);
        } else {
          await pushVaultToSupabase();
        }
      } catch (e) {
        console.error('Vault sync exception:', e);
        updateCloudBadge('⚠ Sync Retry', false);
      }
      renderAll();
    }

    async function pushVaultToSupabase() {
      if (!sb || !currentUser) return;
      updateCloudBadge('☁ Saving...');
      const payload = { cards, binders, wishlists, wishlist, decks, marketListings, communitySettings };
      const { error } = await sb
        .from('user_vaults')
        .upsert({
          user_id: currentUser.id,
          vault_data: payload,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id' });

      if (error) {
        console.error('Supabase save error:', error);
        updateCloudBadge('⚠ Save Error', false);
      } else {
        updateCloudBadge('☁ Cloud Synced');
        pushCommunityProfileToSupabase(false);
      }
    }

    function saveState() {
      localStorage.setItem('bm_dex_pc_cards_v2', JSON.stringify(cards));
      localStorage.setItem('bm_dex_pc_binders_v2', JSON.stringify(binders));
      localStorage.setItem('bm_dex_pc_wishlists_meta_v1', JSON.stringify(wishlists));
      localStorage.setItem('bm_dex_pc_wishlist_v1', JSON.stringify(wishlist));
      localStorage.setItem('bm_dex_pc_decks_v1', JSON.stringify(decks));
      localStorage.setItem('bm_dex_pc_market_v1', JSON.stringify(marketListings));
      localStorage.setItem('bm_dex_pc_comm_settings_v1', JSON.stringify(communitySettings));

      if (sb && currentUser) {
        clearTimeout(cloudSyncTimer);
        cloudSyncTimer = setTimeout(pushVaultToSupabase, 600);
      }
    }

    // ==================== AUTH UI & USERNAME HANDLING ====================
    function showAuthMessage(msg, isOk = false) {
      const box = document.getElementById('authMessageBox');
      box.textContent = msg;
      box.className = isOk ? 'auth-msg ok' : 'auth-msg';
      box.classList.remove('hidden');
    }

    function enterAppShell(userObj = null) {
      currentUser = userObj;
      window.currentUser = userObj;
      document.getElementById('authScreen').classList.add('hidden');
      document.getElementById('appShell').classList.remove('hidden');

      renderAll();

      if (userObj) {
        document.getElementById('loggedUserLabel').textContent = `Vault: @${extractDisplayUsername(userObj)}`;
        loadVaultFromSupabase(userObj.id);
        window.dispatchEvent(new Event('bm:user-authenticated'));
      } else {
        document.getElementById('loggedUserLabel').textContent = 'Offline Local Mode';
        updateCloudBadge('Local Only', false);
      }
    }

    document.getElementById('authTabLogin').addEventListener('click', () => {
      authMode = 'login';
      document.getElementById('authTabLogin').classList.add('active');
      document.getElementById('authTabSignup').classList.remove('active');
      document.getElementById('authSubmitBtn').textContent = 'Sign In to My Vault';
      document.getElementById('authMessageBox').classList.add('hidden');
    });

    document.getElementById('authTabSignup').addEventListener('click', () => {
      authMode = 'signup';
      document.getElementById('authTabSignup').classList.add('active');
      document.getElementById('authTabLogin').classList.remove('active');
      document.getElementById('authSubmitBtn').textContent = 'Create My Account';
      document.getElementById('authMessageBox').classList.add('hidden');
    });

    document.getElementById('offlineGuestBtn').addEventListener('click', () => enterAppShell(null));

    document.getElementById('authForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!sb) {
        showAuthMessage('Unable to load Supabase client. Check internet connection.');
        return;
      }
      const cleanUser = normalizeUsername(document.getElementById('authUsername').value);
      if (cleanUser.length < 3) {
        showAuthMessage('Username must have at least 3 valid characters (letters, numbers, _, -).');
        return;
      }
      const internalEmail = usernameToInternalEmail(cleanUser);
      const password = document.getElementById('authPassword').value;
      const btn = document.getElementById('authSubmitBtn');
      btn.disabled = true;

      try {
        if (authMode === 'signup') {
          const { data, error } = await sb.auth.signUp({
            email: internalEmail,
            password,
            options: { data: { username: cleanUser } }
          });
          if (error) {
            if ((error.message || '').toLowerCase().includes('already registered')) {
              throw new Error('This username is already taken. Choose another one.');
            }
            throw error;
          }
          if (data.session && data.user) {
            enterAppShell(data.user);
          } else {
            showAuthMessage('Turn off "Confirm email" in Supabase Authentication → Providers → Email so username accounts log in immediately.', true);
          }
        } else {
          const { data, error } = await sb.auth.signInWithPassword({ email: internalEmail, password });
          if (error) throw new Error('Invalid username or password.');
          if (data.user) enterAppShell(data.user);
        }
      } catch (err) {
        showAuthMessage(err.message || 'Authentication error.');
      } finally {
        btn.disabled = false;
      }
    });

    document.getElementById('logoutBtn').addEventListener('click', async () => {
      if (sb) await sb.auth.signOut();
      currentUser = null;
      document.getElementById('appShell').classList.add('hidden');
      document.getElementById('authScreen').classList.remove('hidden');
    });

    (async function initAuth() {
      populateGameVariantSelect('localVariantFilter', activeGame, false);
      populateGameVariantSelect('wishVariantFilter', wishFilterGame, false);
      populateGameFilterDropdowns(activeGame);
      populateSetDatalistForGame('mtg');

      if (sb) {
        sb.auth.onAuthStateChange((event, session) => {
          if (event === 'SIGNED_IN' && session?.user && !currentUser) {
            enterAppShell(session.user);
          }
        });

        const { data } = await sb.auth.getSession();
        if (data?.session?.user) {
          enterAppShell(data.session.user);
        }
      }
    })();

    // ==================== CORE APP LOGIC ====================
    function formatMoney(eurVal) { return `€${Number(eurVal || 0).toFixed(2)}`; }
    function getCardUnitPrice(card) { return Number(card.priceEur || 0); }

    function updateMarketDropBadge() {
      const drops = wishlist.filter(w => Number(w.prevPriceEur || 0) > Number(w.priceEur || 0));
      const navBadge = document.getElementById('navDropCountBadge');
      if (navBadge) {
        navBadge.textContent = String(drops.length);
        navBadge.classList.toggle('hidden', drops.length === 0);
      }
    }

    function computeCommunityTradeMatches() {
      const myUserId = currentUser?.id || '';
      const otherMembers = communityProfiles.filter(p => p.user_id !== myUserId);

      // 1. Cards I own that friends want
      const theyWantMatches = [];
      otherMembers.forEach(friend => {
        const friendLists = Array.isArray(friend.shared_wishlists) ? friend.shared_wishlists : [];
        friendLists.forEach(wl => {
          (wl.items || []).forEach(wItem => {
            const cleanName = (wItem.name || '').toLowerCase().trim();
            const myOwned = cards.filter(c => (c.name || '').toLowerCase().trim() === cleanName);
            if (myOwned.length) {
              const totalQty = myOwned.reduce((s, c) => s + Number(c.qty || 1), 0);
              const isMarkedTrade = myOwned.some(c => c.forTrade);
              theyWantMatches.push({
                friendUsername: friend.username,
                friendUserId: friend.user_id,
                listName: wl.name,
                cardName: wItem.name,
                setCode: myOwned[0].setCode || wItem.setCode || '',
                number: myOwned[0].number || wItem.number || '',
                priceEur: Number(myOwned[0].priceEur || wItem.priceEur || 0),
                image: myOwned[0].image || wItem.image || '',
                myQty: totalQty,
                isMarkedTrade
              });
            }
          });
        });
      });

      // 2. Cards friends have For Trade that are on my Wish Lists
      const youWantMatches = [];
      const myWishNames = new Set(wishlist.map(w => (w.name || '').toLowerCase().trim()));
      otherMembers.forEach(friend => {
        const friendTrades = Array.isArray(friend.trade_cards) ? friend.trade_cards : [];
        friendTrades.forEach(tCard => {
          const cleanName = (tCard.name || '').toLowerCase().trim();
          if (myWishNames.has(cleanName)) {
            youWantMatches.push({
              friendUsername: friend.username,
              friendUserId: friend.user_id,
              cardName: tCard.name,
              setCode: tCard.setCode || '',
              number: tCard.number || '',
              finish: tCard.finish || 'Non-Foil',
              condition: tCard.condition || 'NM',
              priceEur: Number(tCard.priceEur || 0),
              image: tCard.image || ''
            });
          }
        });
      });

      return { theyWantMatches, youWantMatches };
    }

    function updateCommunityMatchBadge() {
      const { theyWantMatches, youWantMatches } = computeCommunityTradeMatches();
      const total = theyWantMatches.length + youWantMatches.length;
      const badge = document.getElementById('navCommunityMatchBadge');
      if (badge) {
        badge.textContent = String(total);
        badge.classList.toggle('hidden', total === 0);
      }
    }

    function syncPageSearchWishListDropdown() {
      const sel = document.getElementById('pageSearchTargetWishList');
      if (!sel) return;
      ensureWishListsIntegrity();
      const prev = sel.value;
      sel.innerHTML = wishlists.map(wl => `<option value="${wl.id}">${wl.name}</option>`).join('');
      if (wishlists.some(wl => wl.id === prev)) sel.value = prev;
      else if (activeWishListId !== 'all') sel.value = activeWishListId;
    }

    function switchTab(tab) {
      activeTab = tab;
      hideDeckCardHoverTooltip();
      pendingSwapSlot = null;
      ['collection', 'search', 'binders', 'decks', 'wishlist', 'market', 'community'].forEach(t => {
        const viewEl = document.getElementById(`view-${t}`);
        if (viewEl) viewEl.classList.toggle('hidden', t !== tab);
        const nb = document.getElementById(`nav-${t}`);
        if (nb) nb.classList.toggle('active', t === tab);
        const mb = document.getElementById(`mnav-${t}`);
        if (mb) mb.classList.toggle('active', t === tab);
      });
      if (tab === 'collection') { renderGameHubs(); renderCollection(); }
      if (tab === 'search') {
        populateSetDatalistForGame('mtg');
        syncPageSearchWishListDropdown();
        document.getElementById('pageSearchQuery')?.focus();
      }
      if (tab === 'binders') { binderViewSubMode = 'library'; setBinderGameTab('all'); }
      if (tab === 'decks') { deckViewSubMode = 'library'; renderDeckView(); }
      if (tab === 'wishlist') renderWishListView();
      if (tab === 'market') renderMarketView();
      if (tab === 'community') {
        renderCommunityView();
        fetchCommunityProfiles();
      }
    }

    function selectHomeGame(gameId) {
      activeGame = gameId;
      collectionExpanded = false;
      document.getElementById('localSearch').value = '';
      populateGameVariantSelect('localVariantFilter', activeGame, false);
      renderGameHubs();
      renderCollection();
    }

    function renderGameHubs() {
      const meta = GAMES.mtg;
      const totalQty = cards.reduce((acc, c) => acc + Number(c.qty || 0), 0);
      const totalVal = cards.reduce((acc, c) => acc + getCardUnitPrice(c) * Number(c.qty || 0), 0);
      const foilQty = cards.filter(c => isFoilFinish(c.finish)).reduce((acc, c) => acc + Number(c.qty || 0), 0);
      const foilPct = totalQty > 0 ? Math.round((foilQty / totalQty) * 100) : 0;
      const top = [...cards].sort((a, b) => getCardUnitPrice(b) - getCardUnitPrice(a))[0];
      const topName = top ? String(top.name).replace(/</g, '&lt;') : '—';

      const tile = (title, value, sub, valStyle = '') => `
        <div class="hub-card mtg" style="opacity:1; cursor:default;">
          <div class="hub-top"><span class="hub-title" style="font-size:12px; color:var(--text-muted);">${title}</span></div>
          <div class="hub-mid"><span class="hub-value" style="${valStyle}">${value}</span></div>
          <div class="hub-bot"><span>${sub}</span></div>
        </div>`;

      document.getElementById('gameHubCards').innerHTML =
        tile('Collection Value', `€${totalVal.toFixed(2)}`, 'Cardmarket (EUR)') +
        tile('Total Cards', String(totalQty), `${cards.length} unique printings`) +
        tile('Foils', String(foilQty), `${foilPct}% of your collection`) +
        tile('Most Valuable Card', top ? `€${getCardUnitPrice(top).toFixed(2)}` : '—', topName);

      document.getElementById('grandTotalValue').textContent = `€${totalVal.toFixed(2)}`;

      const iconEl = document.getElementById('activeGameIcon');
      iconEl.className = `ws-icon ${meta.badgeCls}`;
      iconEl.textContent = meta.short;
      document.getElementById('activeGameTitle').textContent = `${meta.name} Collection`;
      const badgeEl = document.getElementById('activeGameBadge');
      badgeEl.className = `badge-game ${meta.badgeCls}`;
      badgeEl.textContent = meta.subtitle;
      document.getElementById('activeGameStats').textContent = `${totalQty} cards • ${cards.length} unique printings • €${totalVal.toFixed(2)} (Cardmarket)`;
      document.getElementById('addForCurrentGameBtn').textContent = '+ Add Magic Card';
    }

    function setLayoutMode(mode) {
      layoutMode = mode;
      document.getElementById('mode-grid').classList.toggle('active', mode === 'grid');
      document.getElementById('mode-table').classList.toggle('active', mode === 'table');
      document.getElementById('collectionGrid').classList.toggle('hidden', mode !== 'grid');
      document.getElementById('collectionSeeMoreWrap').classList.toggle('hidden', mode !== 'grid');
      document.getElementById('collectionTableWrap').classList.toggle('hidden', mode !== 'table');
      renderCollection();
    }

    function renderCollection() {
      const q = (document.getElementById('localSearch').value || '').toLowerCase();
      const vFilter = document.getElementById('localVariantFilter')?.value || 'all';
      const sortMode = document.getElementById('localSortSelect')?.value || 'recent';

      const looseBtn = document.getElementById('toggleLooseOnlyBtn');
      if (looseBtn) looseBtn.classList.toggle('active-filter', collectionLooseOnly);
      const tradeBtn = document.getElementById('toggleTradeOnlyBtn');
      if (tradeBtn) tradeBtn.classList.toggle('active-filter', collectionTradeOnly);

      let filtered = cards.filter(c => {
        if (c.game !== activeGame) return false;
        if (!cardMatchesGameVariant(c, activeGame, vFilter)) return false;
        if (collectionLooseOnly && getCardAllocations(c).filter(a => a.type !== 'trade').length > 0) return false;
        if (collectionTradeOnly && !c.forTrade) return false;
        if (q && !c.name.toLowerCase().includes(q) && !c.setName.toLowerCase().includes(q) && !c.setCode.toLowerCase().includes(q)) return false;
        return true;
      });

      if (sortMode === 'price_desc') filtered.sort((a, b) => getCardUnitPrice(b) - getCardUnitPrice(a));
      else if (sortMode === 'price_asc') filtered.sort((a, b) => getCardUnitPrice(a) - getCardUnitPrice(b));
      else if (sortMode === 'set_num') filtered.sort((a, b) => (a.setCode || '').localeCompare(b.setCode || '') || parseCollectorNumeric(a.number) - parseCollectorNumeric(b.number));
      else if (sortMode === 'name_asc') filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

      const grid = document.getElementById('collectionGrid');
      const tbody = document.getElementById('collectionTableBody');
      const seeMoreWrap = document.getElementById('collectionSeeMoreWrap');
      const seeMoreBtn = document.getElementById('toggleCollectionExpandBtn');

      grid.className = collectionExpanded ? 'cards-grid' : 'cards-horizontal-row';

      if (!filtered.length) {
        grid.innerHTML = `<div style="width:100%; grid-column:1/-1; text-align:center; padding:44px 12px; font-size:12px; color:var(--text-dim); background:var(--bg-input); border:1px solid var(--border); border-radius:14px;">No ${GAMES[activeGame].name} cards match your filter. Click <strong>+ Add ${GAMES[activeGame].name} Card</strong> to search or add cards!</div>`;
        tbody.innerHTML = '';
        seeMoreWrap.classList.add('hidden');
        return;
      }

      if (layoutMode === 'grid') {
        seeMoreWrap.classList.toggle('hidden', filtered.length <= 1);
        seeMoreBtn.textContent = collectionExpanded
          ? 'Show less ↑'
          : `See more (${filtered.length} cards) ↓`;
      } else {
        seeMoreWrap.classList.add('hidden');
      }

      grid.innerHTML = filtered.map(card => {
        const isFoil = isFoilFinish(card.finish);
        const langObj = getLanguageFlagObj(card.language || 'EN');
        const allocs = getCardAllocations(card);
        const fallbackImg = makeFallbackCardArt(card.game, card.name, card.setCode, card.number, card.rarity);

        const allocHTML = allocs.length
          ? allocs.slice(0, 2).map(a => `<span class="alloc-pill ${a.type === 'deck' ? 'deck' : (a.type === 'trade' ? 'trade' : '')}">${a.label}</span>`).join('')
          : `<span class="alloc-pill loose">Unassigned</span>`;

        return `
          <div class="tcg-card" data-open-card="${card.id}">
            <div style="width:100%;">
              <div class="card-art-wrap ${isFoil ? 'foil-shimmer' : ''}">
                <img src="${card.image}" alt="${card.name}" loading="lazy" onerror="handleSmartCardImgError(this, '${fallbackImg}')" />
                <span class="lang-flag-pill" title="Language: ${langObj.label}">${langObj.svg}</span>
                <span class="qty-badge">×${card.qty}</span>
                <div class="card-bottom-tags">
                  <span class="mini-tag">${card.finish || card.condition}</span>
                  <span class="mini-tag neon">${card.setCode} #${card.number}</span>
                </div>
              </div>
              <div class="card-meta">
                <div class="card-name" title="${card.name}">${card.name}</div>
                <div class="card-set">${card.setName}</div>
                <div class="card-alloc-row">${allocHTML}</div>
              </div>
            </div>
            <div class="card-footer" style="width:100%;">
              ${collectionExpanded ? `
                <div class="quick-qty-bar" onclick="event.stopPropagation();">
                  <button type="button" class="quick-qty-btn" data-quick-qty="${card.id}" data-delta="-1" title="Decrease quantity">−</button>
                  <span class="mono" style="font-size:11px; font-weight:800; padding:0 4px;">${card.qty}</span>
                  <button type="button" class="quick-qty-btn" data-quick-qty="${card.id}" data-delta="1" title="Increase quantity">+</button>
                </div>
              ` : `<span style="font-size:10px; color:var(--text-dim);">${card.condition || 'NM'}</span>`}
              <span class="card-price">${formatMoney(card.priceEur)}</span>
            </div>
          </div>
        `;
      }).join('');

      tbody.innerHTML = filtered.map(card => {
        const langObj = getLanguageFlagObj(card.language || 'EN');
        const allocs = getCardAllocations(card);
        const unit = getCardUnitPrice(card);
        const fallbackImg = makeFallbackCardArt(card.game, card.name, card.setCode, card.number, card.rarity);
        const allocText = allocs.length ? allocs.map(a => a.label).join(' • ') : 'Loose / Unassigned';
        return `
          <tr class="clickable-row" data-open-card="${card.id}">
            <td><div class="td-card"><img src="${card.image}" class="td-thumb" onerror="handleSmartCardImgError(this, '${fallbackImg}')" /><div><div>${card.name}</div><div style="font-size:10px; color:var(--text-dim); font-weight:400;">${card.finish || 'Non-Foil'} • ${card.rarity}</div></div></div></td>
            <td style="color:var(--text-muted);">${card.setCode} #${card.number}</td>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${langObj.svg} <span class="mono">${card.condition || 'NM'}</span></span></td>
            <td style="color:var(--text-muted); font-size:11px;">${allocText}</td>
            <td class="text-right mono" style="font-weight:700;">${card.qty}</td>
            <td class="text-right mono" style="color:var(--text-muted);">€${unit.toFixed(2)}</td>
            <td class="text-right mono" style="font-weight:800; color:var(--neon);">€${(unit * card.qty).toFixed(2)}</td>
          </tr>
        `;
      }).join('');
    }

    // ==================== COMMUNITY HUB RENDERING ====================
    function renderCommunityView() {
      const myUserId = currentUser?.id || '';
      const myPayload = buildMyCommunityPayload();

      // Populate settings controls
      const bioInp = document.getElementById('commBioInput');
      if (bioInp && document.activeElement !== bioInp) bioInp.value = communitySettings.bio || '';

      const tbSel = document.getElementById('commTradeBinderSelect');
      if (tbSel) {
        tbSel.innerHTML = `<option value="">Only individually marked "For Trade" cards</option>` +
          binders.map(b => `<option value="${b.id}" ${communitySettings.tradeBinderId === b.id ? 'selected' : ''}>Binder: ${b.name} (${Object.keys(b.slots || {}).length} cards)</option>`).join('');
      }

      const wishChk = document.getElementById('commShareWishlistsChk');
      if (wishChk) wishChk.checked = communitySettings.shareWishlists !== false;
      const mktChk = document.getElementById('commShareMarketChk');
      if (mktChk) mktChk.checked = communitySettings.shareMarketListings !== false;

      document.getElementById('commMyStatsPreview').textContent =
        `${myPayload.trade_cards.length} Trade Cards • ${myPayload.featured_pulls.length} Showcase Pulls • ${myPayload.shared_wishlists.length} Shared Lists`;

      // Render Trade Matches
      const { theyWantMatches, youWantMatches } = computeCommunityTradeMatches();
      document.getElementById('matchTheyWantCount').textContent = `${theyWantMatches.length} matches`;
      document.getElementById('matchYouWantCount').textContent = `${youWantMatches.length} matches`;

      const theyWantEl = document.getElementById('matchTheyWantList');
      if (!theyWantMatches.length) {
        theyWantEl.innerHTML = `<div style="text-align:center; padding:22px 10px; font-size:11.5px; color:var(--text-dim);">No matches yet. When friends add cards to their Wish Lists that you own, they'll appear here!</div>`;
      } else {
        theyWantEl.innerHTML = theyWantMatches.map(m => `
          <div class="match-row" data-hover-game="mtg" data-hover-name="${m.cardName}" data-hover-set="${m.setCode}" data-hover-num="${m.number}" data-hover-price="${m.priceEur}" data-hover-img="${m.image}">
            <div style="min-width:0;">
              <div class="deck-hover-name" style="font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${m.cardName}</div>
              <div class="mono" style="font-size:10px; color:var(--text-muted);">Wanted by <strong style="color:var(--neon);">@${m.friendUsername}</strong> (${m.listName}) • You own ×${m.myQty}</div>
            </div>
            <span class="mono" style="font-size:11px; font-weight:800; color:${m.isMarkedTrade ? 'var(--emerald)' : '#facc15'}; flex-shrink:0;">
              ${m.isMarkedTrade ? '⇄ For Trade' : 'In Vault'} • €${m.priceEur.toFixed(2)}
            </span>
          </div>
        `).join('');
      }

      const youWantEl = document.getElementById('matchYouWantList');
      if (!youWantMatches.length) {
        youWantEl.innerHTML = `<div style="text-align:center; padding:22px 10px; font-size:11.5px; color:var(--text-dim);">No matches yet. Add cards to your Wish List or ask friends to mark cards For Trade!</div>`;
      } else {
        youWantEl.innerHTML = youWantMatches.map(m => `
          <div class="match-row" data-hover-game="mtg" data-hover-name="${m.cardName}" data-hover-set="${m.setCode}" data-hover-num="${m.number}" data-hover-price="${m.priceEur}" data-hover-img="${m.image}">
            <div style="min-width:0;">
              <div class="deck-hover-name" style="font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${m.cardName}</div>
              <div class="mono" style="font-size:10px; color:var(--text-muted);">Offered by <strong style="color:#fb923c;">@${m.friendUsername}</strong> • ${m.condition} (${m.finish})</div>
            </div>
            <button type="button" class="btn-secondary" style="padding:4px 9px; font-size:10.5px; color:var(--neon); flex-shrink:0;" data-open-comm-profile="${m.friendUserId}">View @${m.friendUsername}</button>
          </div>
        `).join('');
      }

      // Render Members Grid
      const q = (document.getElementById('commSearchInput')?.value || '').toLowerCase().trim();
      let displayProfiles = [...communityProfiles];

      // Ensure current user always sees their own live preview card even before first cloud fetch
      if (currentUser && !displayProfiles.some(p => p.user_id === currentUser.id)) {
        displayProfiles.unshift({
          user_id: currentUser.id,
          ...myPayload,
          updated_at: new Date().toISOString()
        });
      }

      if (q) {
        displayProfiles = displayProfiles.filter(p => {
          const uMatch = (p.username || '').toLowerCase().includes(q) || (p.bio || '').toLowerCase().includes(q);
          const tMatch = (p.trade_cards || []).some(c => (c.name || '').toLowerCase().includes(q));
          const wMatch = (p.shared_wishlists || []).some(wl => (wl.items || []).some(c => (c.name || '').toLowerCase().includes(q)));
          const sMatch = (p.featured_pulls || []).some(c => (c.name || '').toLowerCase().includes(q));
          return uMatch || tMatch || wMatch || sMatch;
        });
      }

      document.getElementById('communityMemberCountBadge').textContent = `${displayProfiles.length} ${displayProfiles.length === 1 ? 'Member' : 'Members'}`;
      const grid = document.getElementById('communityMembersGrid');

      if (!displayProfiles.length) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:42px 14px; font-size:12px; color:var(--text-dim); background:var(--bg-input); border:1px solid var(--border); border-radius:14px;">No community profiles found yet. Click <strong>☁ Publish My Profile</strong> above to be the first!</div>`;
        return;
      }

      grid.innerHTML = displayProfiles.map(p => {
        const isMe = p.user_id === myUserId;
        const initials = (p.username || 'U').slice(0, 2).toUpperCase();
        const trades = Array.isArray(p.trade_cards) ? p.trade_cards : [];
        const pulls = Array.isArray(p.featured_pulls) ? p.featured_pulls : [];
        const wLists = Array.isArray(p.shared_wishlists) ? p.shared_wishlists : [];
        const totalWishItems = wLists.reduce((s, l) => s + (l.items || []).length, 0);

        const previewImgs = [...pulls, ...trades].filter(c => c.image).slice(0, 4);
        const thumbsHTML = previewImgs.length
          ? previewImgs.map(c => `<img src="${c.image}" title="${c.name}" style="width:42px; height:58px; object-fit:cover; border-radius:6px; border:1px solid rgba(255,255,255,0.14);" />`).join('')
          : `<span style="font-size:11px; color:var(--text-dim); padding:18px 0;">No featured cards shared yet</span>`;

        return `
          <div class="member-card" style="${isMe ? 'border-color:var(--neon-border);' : ''}">
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
                <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                  <div class="member-avatar">${initials}</div>
                  <div style="min-width:0;">
                    <div style="font-size:15px; font-weight:800; color:#fff; display:flex; align-items:center; gap:6px;">
                      <span>@${p.username}</span>
                      ${isMe ? `<span class="active-tag">You</span>` : ''}
                    </div>
                    <div style="font-size:11px; color:var(--text-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.bio || 'MTG Collector & Trader'}</div>
                  </div>
                </div>
              </div>

              <div style="display:flex; align-items:center; gap:7px; margin-top:12px; min-height:60px;">
                ${thumbsHTML}
              </div>
            </div>

            <div class="hub-bot" style="align-items:center;">
              <span>⇄ ${trades.length} Trade • ★ ${totalWishItems} Wish</span>
              <button type="button" class="btn-neon" style="padding:5px 12px; font-size:11px;" data-open-comm-profile="${p.user_id}">Inspect Profile →</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function openCommunityProfileModal(userId) {
      let profile = communityProfiles.find(p => p.user_id === userId);
      if (!profile && currentUser && currentUser.id === userId) {
        profile = { user_id: currentUser.id, ...buildMyCommunityPayload() };
      }
      if (!profile) return;

      const isMe = profile.user_id === (currentUser?.id || '');
      const pulls = Array.isArray(profile.featured_pulls) ? profile.featured_pulls : [];
      const trades = Array.isArray(profile.trade_cards) ? profile.trade_cards : [];
      const wLists = Array.isArray(profile.shared_wishlists) ? profile.shared_wishlists : [];

      window._viewedCommunityProfile = profile;

      document.getElementById('commModalUsername').textContent = `@${profile.username}${isMe ? ' (Your Public View)' : ''}`;
      document.getElementById('commModalBio').textContent = profile.bio || 'Magic: The Gathering Collector & Trader';

      const pullsHTML = pulls.length
        ? `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(135px, 1fr)); gap:10px;">
            ${pulls.map(c => `
              <div class="api-item" style="cursor:default;">
                <div class="api-item-art-wrap ${isFoilFinish(c.finish) ? 'foil-shimmer' : ''}">
                  <img src="${c.image || makeFallbackCardArt('mtg', c.name, c.setCode, c.number, c.rarity)}" />
                </div>
                <div style="font-size:11.5px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${c.name}</div>
                <div class="mono" style="font-size:10px; color:var(--neon);">${c.setCode} • €${Number(c.priceEur || 0).toFixed(2)}</div>
              </div>
            `).join('')}
          </div>`
        : `<div style="font-size:12px; color:var(--text-dim); padding:10px; background:var(--bg-input); border-radius:10px;">No showcase cards highlighted yet.</div>`;

      const tradesHTML = trades.length
        ? `<div style="display:flex; flex-direction:column; gap:7px; max-height:240px; overflow-y:auto;">
            ${trades.map((c, idx) => `
              <div class="deck-row" data-hover-game="mtg" data-hover-name="${c.name}" data-hover-set="${c.setCode || ''}" data-hover-num="${c.number || ''}" data-hover-price="${c.priceEur || 0}" data-hover-img="${c.image || ''}">
                <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                  <img src="${c.image || makeFallbackCardArt('mtg', c.name, c.setCode, c.number, 'Trade')}" style="width:26px; height:36px; border-radius:4px; object-fit:cover;" />
                  <div style="min-width:0;">
                    <div class="deck-hover-name" style="font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${c.qty || 1}× ${c.name}</div>
                    <div class="mono" style="font-size:10px; color:var(--text-muted);">${c.setCode} ${c.number ? '#' + c.number : ''} • ${c.finish} • ${c.condition}/${c.language}</div>
                  </div>
                </div>
                <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
                  <span class="mono" style="font-size:11.5px; font-weight:800; color:var(--neon);">€${Number(c.priceEur || 0).toFixed(2)}</span>
                  ${!isMe ? `<button type="button" class="btn-secondary" style="padding:4px 8px; font-size:10.5px; color:#facc15;" data-comm-add-wish-idx="${idx}">★ + Wish</button>` : ''}
                </div>
              </div>
            `).join('')}
          </div>`
        : `<div style="font-size:12px; color:var(--text-dim); padding:10px; background:var(--bg-input); border-radius:10px;">No cards currently listed for trade.</div>`;

      const wishHTML = wLists.length
        ? wLists.map(wl => `
            <div style="background:var(--bg-input); border:1px solid var(--border); border-radius:12px; padding:10px; display:flex; flex-direction:column; gap:6px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:12.5px; color:#facc15;">★ ${wl.name}</strong>
                <span class="mono" style="font-size:10.5px; color:var(--text-muted);">${(wl.items || []).length} cards</span>
              </div>
              ${(wl.items || []).length ? (wl.items || []).map(w => {
                const iOwnIt = getOwnedQtyForCardName('mtg', w.name) > 0;
                return `
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:11.5px; padding:4px 6px; border-radius:7px; background:var(--bg-card);" data-hover-game="mtg" data-hover-name="${w.name}" data-hover-set="${w.setCode || ''}" data-hover-num="${w.number || ''}" data-hover-price="${w.priceEur || 0}" data-hover-img="${w.image || ''}">
                    <span class="deck-hover-name">${w.name} <span class="mono" style="font-size:10px; color:var(--text-dim);">(${w.setCode})</span></span>
                    <span class="mono" style="font-size:10.5px; color:${iOwnIt ? 'var(--emerald)' : 'var(--text-muted)'};">${iOwnIt ? '✓ You Own This!' : '€' + Number(w.priceEur || 0).toFixed(2)}</span>
                  </div>
                `;
              }).join('') : `<div style="font-size:11px; color:var(--text-dim);">Empty list</div>`}
            </div>
          `).join('')
        : `<div style="font-size:12px; color:var(--text-dim); padding:10px; background:var(--bg-input); border-radius:10px;">Wish lists are private or empty.</div>`;

      document.getElementById('commModalBody').innerHTML = `
        <div style="display:flex; flex-direction:column; gap:14px;">
          <div>
            <div class="mono" style="font-size:11px; color:var(--neon); margin-bottom:6px; text-transform:uppercase;">✨ Featured Showcase / Recent Pulls</div>
            ${pullsHTML}
          </div>
          <div>
            <div class="mono" style="font-size:11px; color:#fb923c; margin-bottom:6px; text-transform:uppercase;">⇄ Available For Trade (${trades.length})</div>
            ${tradesHTML}
          </div>
          <div>
            <div class="mono" style="font-size:11px; color:#facc15; margin-bottom:6px; text-transform:uppercase;">★ Public Wish Lists</div>
            <div style="display:flex; flex-direction:column; gap:8px;">${wishHTML}</div>
          </div>
        </div>
      `;

      document.getElementById('communityProfileModal').classList.remove('hidden');
    }

    // ==================== DEDICATED SEARCH TAB LOGIC ====================
    async function fetchScryfallPrintings({ query, setRaw, selectedLang, eraFilter, apiVarFilter }) {
      const setInfo = extractSetQueryInfo(setRaw, 'mtg');
      let scryParts = [];
      if (query) scryParts.push(query);
      if (setInfo.code) scryParts.push(`e:${setInfo.code.toLowerCase()}`);
      else if (setInfo.nameOnly) scryParts.push(`e:"${setInfo.nameOnly}"`);

      if (selectedLang === 'all') scryParts.push('lang:any');
      else scryParts.push(`lang:${SCRYFALL_LANG_MAP[selectedLang] || 'en'}`);

      if (eraFilter === 'mtg_recent') scryParts.push('year>=2021');
      else if (eraFilter === 'mtg_modern') scryParts.push('year>=2003 year<=2020');
      else if (eraFilter === 'mtg_old') scryParts.push('year<=2002');

      if (apiVarFilter === 'borderless') scryParts.push('(is:borderless OR is:extendedart)');
      else if (apiVarFilter === 'showcase') scryParts.push('(is:showcase OR frame:1993 OR frame:1997)');
      else if (apiVarFilter === 'mythic') scryParts.push('r:mythic');
      else if (apiVarFilter === 'rare') scryParts.push('r:rare');
      else if (apiVarFilter === 'uncommon_common') scryParts.push('(r:uncommon OR r:common)');

      const finalQuery = `${scryParts.join(' ')} -is:digital`.trim();
      const url = `https://api.scryfall.com/cards/search?q=${encodeURIComponent(finalQuery)}&unique=prints&order=set`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Scryfall empty');
      const data = await res.json();

      return (data.data || []).flatMap(c => {
        const scryLangRev = { en: 'EN', pt: 'PT', ja: 'JP', zhs: 'ZH', zht: 'ZH', ko: 'KO', es: 'ES', fr: 'FR', de: 'DE', it: 'IT' };
        const cardLang = scryLangRev[c.lang] || (selectedLang !== 'all' ? selectedLang : 'EN');
        const normalPrice = parseFloat(c.prices?.eur || 0);
        const foilPrice = parseFloat(c.prices?.eur_foil || c.prices?.eur_etched || 0);
        const finishes = Array.isArray(c.finishes) && c.finishes.length ? c.finishes : ['nonfoil'];
        const rarityTitle = c.rarity ? (c.rarity.charAt(0).toUpperCase() + c.rarity.slice(1)) : 'Rare';
        const artImg = c.image_uris?.normal || c.card_faces?.[0]?.image_uris?.normal || makeFallbackCardArt('mtg', c.name, c.set.toUpperCase(), c.collector_number, rarityTitle);
        const displayName = c.printed_name || c.name;

        const baseObj = {
          game: 'mtg',
          apiSource: 'scryfall',
          apiId: c.id,
          language: cardLang,
          name: displayName,
          setName: c.set_name,
          setCode: c.set.toUpperCase(),
          number: c.collector_number,
          rarity: rarityTitle,
          frameEffects: c.frame_effects || [],
          releaseDate: c.released_at || '',
          typeLine: c.printed_type_line || c.type_line || 'Magic Card',
          cmc: Number(c.cmc || 0),
          artist: c.artist || '',
          image: artImg
        };

        const expanded = [];
        if (finishes.includes('nonfoil')) {
          expanded.push({ ...baseObj, finish: 'Non-Foil', isFoilVersion: false, variantLabel: `[${cardLang}] ${rarityTitle} (Non-Foil)`, priceEur: normalPrice || foilPrice });
        }
        if (finishes.includes('foil')) {
          expanded.push({ ...baseObj, finish: 'Traditional Foil', isFoilVersion: true, variantLabel: `[${cardLang}] ${rarityTitle} • Foil`, priceEur: foilPrice || normalPrice });
        }
        return expanded;
      });
    }

    function renderStandaloneSearchResults() {
      const rawItems = window._rawPageSearchResults || [];
      const apiVarFilter = document.getElementById('pageSearchVariant')?.value || 'all';
      const eraFilter = document.getElementById('pageSearchEra')?.value || 'all';
      const sortMode = document.getElementById('pageSearchSort')?.value || 'set_asc';
      const resultsEl = document.getElementById('pageSearchResults');
      const countBadge = document.getElementById('pageSearchCountBadge');

      let items = rawItems.filter(it => {
        if (pageSearchFinishFilter === 'foil' && !it.isFoilVersion) return false;
        if (pageSearchFinishFilter === 'normal' && it.isFoilVersion) return false;
        if (!cardMatchesGameVariant(it, 'mtg', apiVarFilter)) return false;
        if (!matchesEraFilter(it.releaseDate, eraFilter)) return false;
        return true;
      });

      if (sortMode === 'set_asc') {
        items.sort((a, b) => (a.setCode || '').localeCompare(b.setCode || '') || parseCollectorNumeric(a.number) - parseCollectorNumeric(b.number) || (a.isFoilVersion ? 1 : 0) - (b.isFoilVersion ? 1 : 0));
      } else if (sortMode === 'price_desc') {
        items.sort((a, b) => (b.priceEur || 0) - (a.priceEur || 0));
      } else if (sortMode === 'price_asc') {
        items.sort((a, b) => (a.priceEur || 0) - (b.priceEur || 0));
      } else if (sortMode === 'date_asc') {
        items.sort((a, b) => (a.releaseDate || '9999').localeCompare(b.releaseDate || '9999') || parseCollectorNumeric(a.number) - parseCollectorNumeric(b.number));
      } else if (sortMode === 'date_desc') {
        items.sort((a, b) => (b.releaseDate || '0000').localeCompare(a.releaseDate || '0000') || parseCollectorNumeric(a.number) - parseCollectorNumeric(b.number));
      } else if (sortMode === 'name_asc') {
        items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      }

      window._lastPageSearchResults = items;
      countBadge.textContent = `${items.length} ${items.length === 1 ? 'printing' : 'printings'}`;

      if (!items.length) {
        resultsEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:44px 16px; font-size:12px; color:var(--text-muted); background:var(--bg-input); border:1px solid var(--border); border-radius:14px;">No printings match your current filters. Try switching <strong>All / Normal / ✦ Foil</strong>.</div>`;
        return;
      }

      resultsEl.innerHTML = items.map((item, idx) => {
        const langObj = getLanguageFlagObj(item.language || 'EN');
        const ownedQty = cards
          .filter(c => c.name === item.name && c.setCode === item.setCode && c.number === item.number && (c.finish || 'Non-Foil') === item.finish)
          .reduce((s, c) => s + Number(c.qty || 0), 0);

        return `
          <div class="api-item">
            <div>
              <div class="api-item-art-wrap ${item.isFoilVersion ? 'foil-shimmer' : ''}">
                <img src="${item.image}" loading="lazy" onerror="handleSmartCardImgError(this, '${makeFallbackCardArt(item.game, item.name, item.setCode, item.number, item.rarity)}')" />
                <span class="lang-flag-pill" title="Language: ${langObj.label}">${langObj.svg}</span>
                ${ownedQty > 0 ? `<span class="qty-badge" style="color:var(--emerald); border-color:rgba(52,211,153,0.45);">Owned ×${ownedQty}</span>` : (item.isFoilVersion ? `<span class="qty-badge" style="color:var(--neon); border-color:var(--neon-border); font-size:9.5px;">✦ Foil</span>` : '')}
                <div class="api-hover-overlay">
                  <button type="button" class="api-hover-btn col" data-page-import-idx="${idx}" data-page-import-dest="collection">+ Collection</button>
                  <button type="button" class="api-hover-btn wish" data-page-import-idx="${idx}" data-page-import-dest="wishlist">★ Wish List</button>
                </div>
              </div>
              <div style="font-size:12.5px; font-weight:700; margin-top:7px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${item.name}">${item.name}</div>
              <div style="font-size:10.5px; color:var(--text-muted); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.setName} (${item.setCode} #${item.number})</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; padding-top:5px; border-top:1px solid rgba(39,39,50,0.6);">
              <span class="mono" style="font-size:12px; color:var(--neon); font-weight:800;">${item.priceEur > 0 ? '€' + item.priceEur.toFixed(2) : 'No €'}</span>
              <span style="font-size:10px; color:var(--text-dim);">${item.finish || 'Non-Foil'}</span>
            </div>
          </div>
        `;
      }).join('');
    }

    async function executeStandalonePageSearch() {
      const selectedLang = document.getElementById('pageSearchLang')?.value || 'all';
      const query = (document.getElementById('pageSearchQuery')?.value || '').trim();
      const setRaw = (document.getElementById('pageSearchSet')?.value || '').trim();
      const apiVarFilter = document.getElementById('pageSearchVariant')?.value || 'all';
      const eraFilter = document.getElementById('pageSearchEra')?.value || 'all';
      const resultsEl = document.getElementById('pageSearchResults');
      const countBadge = document.getElementById('pageSearchCountBadge');

      if (!query && !setRaw && apiVarFilter === 'all' && eraFilter === 'all') {
        countBadge.textContent = 'Enter search';
        resultsEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:44px 16px; font-size:12px; color:var(--text-muted);">Type a <strong>Card Name</strong> or pick a <strong>Set</strong> above to start searching.</div>`;
        return;
      }

      resultsEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:54px 14px; font-size:12px; color:var(--neon);" class="mono">Searching Scryfall live database...</div>`;
      countBadge.textContent = 'Loading...';

      try {
        const rawItems = await fetchScryfallPrintings({ query, setRaw, selectedLang, eraFilter, apiVarFilter });
        window._rawPageSearchResults = rawItems;
        renderStandaloneSearchResults();
      } catch (e) {
        window._rawPageSearchResults = [];
        countBadge.textContent = '0 results';
        resultsEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:44px 16px; font-size:12px; color:var(--text-muted); background:var(--bg-input); border:1px solid var(--border); border-radius:14px;">No cards found on Scryfall for that query. Try another spelling or clear filters.</div>`;
      }
    }

    function addCardItemSilent(item, destination = 'collection', targetWishListId = null) {
      if (!item) return;
      const cardLang = item.language || 'EN';

      if (destination === 'wishlist') {
        ensureWishListsIntegrity();
        const destListId = targetWishListId || (activeWishListId !== 'all' ? activeWishListId : wishlists[0].id);
        const exists = wishlist.find(w =>
          w.listId === destListId &&
          w.name === item.name &&
          w.setCode === item.setCode &&
          w.number === item.number &&
          (w.finish || '') === (item.finish || '')
        );
        if (!exists) {
          wishlist.unshift({
            id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            listId: destListId,
            game: 'mtg',
            apiSource: item.apiSource || 'scryfall',
            apiId: item.apiId || '',
            language: cardLang,
            name: item.name,
            setName: item.setName,
            setCode: item.setCode,
            number: item.number,
            rarity: item.rarity,
            finish: item.finish || 'Non-Foil',
            priceEur: item.priceEur || 0,
            prevPriceEur: item.priceEur || 0,
            image: item.image
          });
        }
        saveState();
        updateMarketDropBadge();
        return;
      }

      const existing = cards.find(c =>
        c.game === 'mtg' &&
        c.name === item.name &&
        c.setCode === item.setCode &&
        c.number === item.number &&
        (c.finish || 'Non-Foil') === (item.finish || 'Non-Foil') &&
        (c.language || 'EN') === cardLang
      );

      if (existing) {
        existing.qty += 1;
        if (item.priceEur > 0) existing.priceEur = item.priceEur;
      } else {
        cards.unshift({
          id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          game: 'mtg',
          apiSource: item.apiSource || 'scryfall',
          apiId: item.apiId || '',
          name: item.name,
          setName: item.setName,
          setCode: item.setCode,
          number: item.number,
          rarity: item.rarity,
          finish: item.finish || 'Non-Foil',
          language: cardLang,
          condition: 'NM',
          qty: 1,
          priceEur: item.priceEur || 0,
          typeLine: item.typeLine || '',
          cmc: item.cmc || 0,
          artist: item.artist || '',
          notes: '',
          binderId: '',
          forTrade: false,
          featuredShowcase: false,
          image: item.image
        });
      }
      saveState();
    }

    // ==================== BINDERS ====================
    function setBinderGameTab(gKey) {
      binderGameTab = gKey || 'all';
      renderBinderView();
    }

    function openSpecificBinder(binderId) {
      const binder = binders.find(b => b.id === binderId);
      if (!binder) return;
      activeBinderId = binder.id;
      currentSpreadIndex = 0;
      pendingSwapSlot = null;
      binderViewSubMode = 'reader';
      renderBinderView();
    }

    function backToBinderShelf() {
      pendingSwapSlot = null;
      binderViewSubMode = 'library';
      renderBinderView();
    }

    function setBinderColorSelection(hexColor) {
      selectedBinderColor = hexColor || '#99FFCC';
      const colorInput = document.getElementById('binderCustomColorInput');
      if (colorInput && /^#[0-9A-Fa-f]{6}$/.test(selectedBinderColor)) {
        colorInput.value = selectedBinderColor;
      }
      document.querySelectorAll('[data-bcolor]').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.bcolor.toLowerCase() === selectedBinderColor.toLowerCase());
      });
    }

    function updateBinderCoverPreviewUI(srcUrl) {
      const wrap = document.getElementById('binderCoverPreviewWrap');
      const img = document.getElementById('binderCoverPreviewImg');
      const clearBtn = document.getElementById('clearBinderCoverBtn');
      if (srcUrl) {
        img.src = srcUrl;
        wrap.classList.remove('hidden');
        clearBtn.classList.remove('hidden');
      } else {
        img.src = '';
        wrap.classList.add('hidden');
        clearBtn.classList.add('hidden');
      }
    }

    function openBinderEditorModal(binderId = null) {
      editingBinderId = binderId;
      uploadedBinderCoverDataUrl = '';
      const isEdit = Boolean(binderId);
      const binder = isEdit ? binders.find(b => b.id === binderId) : null;
      document.getElementById('binderModalTitle').textContent = isEdit ? 'Edit Physical Binder' : 'Create Custom Physical Binder';
      document.getElementById('createBinderConfirmBtn').textContent = isEdit ? 'Save Binder Changes' : 'Create Binder';
      document.getElementById('deleteBinderBtn').classList.toggle('hidden', !isEdit);

      if (isEdit && binder) {
        document.getElementById('newBinderGame').value = binder.game;
        document.getElementById('newBinderName').value = binder.name;
        document.getElementById('newBinderSubtitle').value = binder.subtitle || '';
        document.getElementById('newBinderSheets').value = Math.max(1, Math.ceil(binder.totalPages / 2));
        selectedNewGridSize = binder.gridSize;
        setBinderColorSelection(binder.color || GAMES[binder.game]?.color || '#99FFCC');
        document.getElementById('binderCoverUrlInput').value = (binder.coverImage && !binder.coverImage.startsWith('data:')) ? binder.coverImage : '';
        uploadedBinderCoverDataUrl = (binder.coverImage && binder.coverImage.startsWith('data:')) ? binder.coverImage : '';
        updateBinderCoverPreviewUI(binder.coverImage || '');
      } else {
        const defGame = binderGameTab !== 'all' ? binderGameTab : activeGame;
        document.getElementById('newBinderGame').value = defGame;
        document.getElementById('newBinderName').value = '';
        document.getElementById('newBinderSubtitle').value = '';
        document.getElementById('newBinderSheets').value = 2;
        selectedNewGridSize = 3;
        setBinderColorSelection(GAMES[defGame]?.color || '#99FFCC');
        document.getElementById('binderCoverUrlInput').value = '';
        updateBinderCoverPreviewUI('');
      }
      document.querySelectorAll('[data-grid]').forEach(el => el.classList.toggle('selected', Number(el.dataset.grid) === selectedNewGridSize));
      document.getElementById('newBinderModal').classList.remove('hidden');
    }

    function renderBinderShelf() {
      const filteredBinders = binderGameTab === 'all' ? binders : binders.filter(b => b.game === binderGameTab);
      const grid = document.getElementById('binderShelfGrid');
      if (!filteredBinders.length) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:44px 12px; font-size:12px; color:var(--text-dim); background:var(--bg-input); border:1px solid var(--border); border-radius:14px;">No physical binders in this category yet. Click <strong>+ Create New Binder</strong> to build one!</div>`;
        return;
      }

      grid.innerHTML = filteredBinders.map(b => {
        const meta = GAMES[b.game] || GAMES.mtg;
        const spineColor = b.color || meta.color;
        const perPage = b.gridSize * b.gridSize;
        const totalSlots = b.totalPages * perPage;
        const filledIds = Object.values(b.slots || {});
        const totalVal = filledIds.reduce((sum, cid) => {
          const c = cards.find(x => x.id === cid);
          return sum + (c ? getCardUnitPrice(c) : 0);
        }, 0);
        const fillPct = totalSlots > 0 ? Math.min(100, Math.round((filledIds.length / totalSlots) * 100)) : 0;

        const firstCard = filledIds.map(cid => cards.find(x => x.id === cid)).find(Boolean);
        const bgImageStyle = b.coverImage
          ? `background-image: url('${b.coverImage}');`
          : (firstCard ? `background-image: url('${firstCard.image}');` : `background: linear-gradient(135deg, ${spineColor}33 0%, #121216 100%);`);

        return `
          <div class="binder-album-card" style="border-color: ${spineColor}66;">
            <div class="binder-spine-strip" style="background: ${spineColor};"></div>
            <div class="binder-cover-banner" style="${bgImageStyle} cursor:pointer;" data-open-binder="${b.id}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <span class="badge-game ${meta.badgeCls}">${meta.short}</span>
                <span class="mini-tag" style="border-color:${spineColor}66; color:#fff;">${b.gridSize}×${b.gridSize} • ${b.totalPages}p</span>
              </div>
              <div>
                <div style="font-size:16px; font-weight:800; color:#fff; text-shadow:0 2px 8px rgba(0,0,0,0.9);">${b.name}</div>
                <div style="font-size:11px; color:#d4d4d8; margin-top:2px;">${b.subtitle || `${filledIds.length} / ${totalSlots} pockets filled`}</div>
              </div>
            </div>

            <div class="binder-album-body">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="mono" style="font-size:11px; color:var(--text-muted);">${filledIds.length}/${totalSlots} pockets (${fillPct}%)</span>
                  <span class="mono" style="font-size:15px; font-weight:800; color:var(--neon);">€${totalVal.toFixed(2)}</span>
                </div>
                <div class="match-bar-track"><div class="match-bar-fill" style="width:${fillPct}%; background:${spineColor};"></div></div>
              </div>

              <div class="hub-bot" style="padding-top:8px;">
                <button type="button" class="btn-secondary" style="padding:5px 10px; font-size:11px;" data-edit-binder="${b.id}">✎ Cover &amp; Edit</button>
                <button type="button" class="btn-neon" style="padding:5px 13px; font-size:11px;" data-open-binder="${b.id}">Open Binder →</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderBinderView() {
      const libEl = document.getElementById('binderLibraryView');
      const readerEl = document.getElementById('binderReaderView');
      if (binderViewSubMode !== 'reader') {
        libEl.classList.remove('hidden');
        readerEl.classList.add('hidden');
        renderBinderShelf();
        return;
      }
      libEl.classList.add('hidden');
      readerEl.classList.remove('hidden');

      let binder = binders.find(b => b.id === activeBinderId) || binders[0];
      if (!binder) { backToBinderShelf(); return; }
      activeBinderId = binder.id;
      const meta = GAMES[binder.game] || GAMES.mtg;
      const spineColor = binder.color || meta.color;

      const rBadge = document.getElementById('readerGameBadge');
      rBadge.className = `badge-game ${meta.badgeCls}`;
      rBadge.textContent = meta.short;
      document.getElementById('binderSpecBadge').textContent = `${binder.gridSize}×${binder.gridSize} (${binder.gridSize * binder.gridSize}-Pocket)`;
      document.getElementById('binderTitleDisplay').textContent = binder.name;
      document.getElementById('binderSubtitleDisplay').textContent = binder.subtitle
        ? `${binder.subtitle} • Flip pages with buttons or Left/Right arrow keys`
        : 'Flip pages with buttons or Left/Right arrow keys • Click any pocket to inspect, swap or fill';

      const coverShell = document.getElementById('binderReaderCoverShell');
      if (coverShell) coverShell.style.borderColor = `${spineColor}88`;
      const colorDot = document.getElementById('readerColorDot');
      if (colorDot) colorDot.style.background = spineColor;
      const thumbEl = document.getElementById('readerCoverThumb');
      if (thumbEl) {
        if (binder.coverImage) {
          thumbEl.src = binder.coverImage;
          thumbEl.classList.remove('hidden');
        } else {
          thumbEl.classList.add('hidden');
        }
      }

      const swapHint = document.getElementById('swapModeHintBadge');
      if (swapHint) swapHint.classList.toggle('hidden', pendingSwapSlot === null);

      const totalSpreads = Math.max(1, Math.ceil(binder.totalPages / 2));
      if (currentSpreadIndex >= totalSpreads) currentSpreadIndex = totalSpreads - 1;
      if (currentSpreadIndex < 0) currentSpreadIndex = 0;

      const leftPageNum = currentSpreadIndex * 2 + 1;
      const rightPageNum = leftPageNum + 1;
      document.getElementById('spreadPageIndicator').textContent = `Pages ${leftPageNum}–${rightPageNum} of ${binder.totalPages}`;
      document.getElementById('prevSpreadBtn').disabled = currentSpreadIndex === 0;
      document.getElementById('nextSpreadBtn').disabled = currentSpreadIndex >= totalSpreads - 1;

      renderBinderPage(binder, leftPageNum - 1, 'leftPageGrid', 'leftPageLabel', 'leftPageValue');
      renderBinderPage(binder, rightPageNum - 1, 'rightPageGrid', 'rightPageLabel', 'rightPageValue');

      document.getElementById('pageJumpPills').innerHTML = Array.from({ length: totalSpreads }).map((_, idx) => {
        const p1 = idx * 2 + 1;
        return `<button class="jump-pill ${idx === currentSpreadIndex ? 'active' : ''}" data-jump-spread="${idx}">p.${p1}-${p1 + 1}</button>`;
      }).join('');
    }

    function renderBinderPage(binder, pageIndex, gridId, labelId, valId) {
      const gridEl = document.getElementById(gridId);
      const labelEl = document.getElementById(labelId);
      const valEl = document.getElementById(valId);
      const gSize = binder.gridSize;
      const perPage = gSize * gSize;

      gridEl.style.gridTemplateColumns = `repeat(${gSize}, minmax(0, 1fr))`;
      if (pageIndex >= binder.totalPages) {
        labelEl.textContent = 'END OF BINDER';
        valEl.textContent = '';
        gridEl.innerHTML = '';
        return;
      }

      labelEl.textContent = `PAGE ${pageIndex + 1} (${pageIndex % 2 === 0 ? 'FRONT' : 'BACK'})`;
      let pageEur = 0;
      let html = '';

      for (let i = 0; i < perPage; i++) {
        const slotIdx = pageIndex * perPage + i;
        const cardId = binder.slots[slotIdx];
        const card = cardId ? cards.find(c => c.id === cardId) : null;
        const isSwapSource = pendingSwapSlot === slotIdx;

        if (card) {
          pageEur += getCardUnitPrice(card);
          const fallbackImg = makeFallbackCardArt(card.game, card.name, card.setCode, card.number, card.rarity);
          html += `
            <div class="pocket-slot ${isSwapSource ? 'swap-selected' : ''}" data-slot-click="${slotIdx}">
              <img src="${card.image}" alt="${card.name}" title="${card.name}" onerror="handleSmartCardImgError(this, '${fallbackImg}')" />
              <span class="pocket-price">${formatMoney(card.priceEur)}</span>
              <div class="pocket-actions-top">
                <button type="button" class="pocket-mini-btn swap" data-swap-slot="${slotIdx}" title="Swap / Move card to another pocket">⇄</button>
                <button type="button" class="pocket-mini-btn del" data-clear-slot="${slotIdx}" title="Remove from pocket">✕</button>
              </div>
            </div>
          `;
        } else {
          html += `
            <button type="button" class="pocket-slot ${pendingSwapSlot !== null ? 'swap-selected' : ''}" data-fill-slot="${slotIdx}" title="${pendingSwapSlot !== null ? 'Move selected card here' : 'Place card in pocket'}">
              <span style="font-size:18px; color:${pendingSwapSlot !== null ? 'var(--neon)' : 'var(--text-dim)'};">${pendingSwapSlot !== null ? '⇄' : '+'}</span>
              <span class="mono" style="font-size:9px; color:${pendingSwapSlot !== null ? 'var(--neon)' : 'var(--text-dim)'};">#${slotIdx + 1}</span>
            </button>
          `;
        }
      }
      valEl.textContent = formatMoney(pageEur);
      gridEl.innerHTML = html;
    }

    function openAutoFillBinderModal() {
      const binder = binders.find(b => b.id === activeBinderId);
      if (!binder) return;
      const setsInGame = [...new Set(cards.filter(c => c.game === binder.game && c.setCode).map(c => `${c.setCode}|${c.setName}`))];
      const sel = document.getElementById('autoFillSetSelect');
      sel.innerHTML = `<option value="all">All Unassigned Cards in ${GAMES[binder.game].name}</option>` +
        setsInGame.map(s => {
          const [code, name] = s.split('|');
          return `<option value="${code}">${name} (${code})</option>`;
        }).join('');
      document.getElementById('autoFillBinderModal').classList.remove('hidden');
    }

    function executeAutoFillBinder() {
      const binder = binders.find(b => b.id === activeBinderId);
      if (!binder) return;
      const setCodeFilter = document.getElementById('autoFillSetSelect').value;
      const sortMode = document.getElementById('autoFillSortSelect').value;

      let candidates = cards.filter(c => {
        if (c.game !== binder.game) return false;
        if (c.binderId) return false;
        if (setCodeFilter !== 'all' && c.setCode !== setCodeFilter) return false;
        return true;
      });

      if (!candidates.length) {
        alert('No unassigned cards found matching that filter.');
        return;
      }

      if (sortMode === 'set_num') candidates.sort((a, b) => parseCollectorNumeric(a.number) - parseCollectorNumeric(b.number));
      else if (sortMode === 'price_desc') candidates.sort((a, b) => getCardUnitPrice(b) - getCardUnitPrice(a));
      else if (sortMode === 'name_asc') candidates.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

      const perPage = binder.gridSize * binder.gridSize;
      let cursorSlot = 0;
      let placedCount = 0;

      for (const card of candidates) {
        while (binder.slots[cursorSlot]) cursorSlot++;
        const neededPages = Math.ceil((cursorSlot + 1) / perPage);
        if (neededPages > binder.totalPages) {
          binder.totalPages = neededPages % 2 === 0 ? neededPages : neededPages + 1;
        }
        binder.slots[cursorSlot] = card.id;
        card.binderId = binder.id;
        placedCount++;
        cursorSlot++;
      }

      saveState();
      document.getElementById('autoFillBinderModal').classList.add('hidden');
      renderBinderView();
      renderCollection();
      alert(`Placed ${placedCount} cards into "${binder.name}"!`);
    }

    function openPocketPicker(slotIdx) {
      const binder = binders.find(b => b.id === activeBinderId);
      if (!binder) return;
      pendingPocketSlot = slotIdx;
      document.getElementById('pocketPickerTitle').textContent = `Assign ${GAMES[binder.game].name} Card to Pocket #${slotIdx + 1}`;
      const listEl = document.getElementById('pocketPickerList');
      const eligible = cards.filter(c => c.game === binder.game);

      if (!eligible.length) {
        listEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:30px; font-size:12px; color:var(--text-dim);">No ${GAMES[binder.game].name} cards in your Vault yet. Add some first!</div>`;
      } else {
        listEl.innerHTML = eligible.map(c => {
          const fallbackImg = makeFallbackCardArt(c.game, c.name, c.setCode, c.number, c.rarity);
          return `
            <button class="api-item" data-pick-card="${c.id}">
              <img src="${c.image}" style="width:100%; aspect-ratio:2.5/3.5; object-fit:cover; border-radius:8px;" onerror="handleSmartCardImgError(this, '${fallbackImg}')" />
              <div style="font-size:11px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${c.name}</div>
              <div class="mono" style="font-size:10px; color:var(--neon);">${formatMoney(c.priceEur)}</div>
            </button>
          `;
        }).join('');
      }
      document.getElementById('pocketPickerModal').classList.remove('hidden');
    }

    // ==================== MULTIPLE WISH LISTS ENGINE ====================
    function renderWishListTabs() {
      ensureWishListsIntegrity();
      const bar = document.getElementById('wishListTabsBar');
      if (!bar) return;

      const allCount = wishlist.length;
      let html = wishlists.map(wl => {
        const count = wishlist.filter(w => w.listId === wl.id).length;
        const isActive = activeWishListId === wl.id;
        return `
          <button type="button" class="wl-pill ${isActive ? 'active' : ''}" data-select-wishlist="${wl.id}">
            <span>★ ${wl.name}</span>
            <span class="wl-pill-count">${count}</span>
          </button>
        `;
      }).join('');

      html += `
        <button type="button" class="wl-pill ${activeWishListId === 'all' ? 'active' : ''}" data-select-wishlist="all">
          <span>All Lists</span>
          <span class="wl-pill-count">${allCount}</span>
        </button>
      `;
      bar.innerHTML = html;

      const activeListObj = wishlists.find(l => l.id === activeWishListId);
      document.getElementById('activeWishListHeading').textContent = activeWishListId === 'all'
        ? 'All Wish Lists Combined'
        : (activeListObj ? activeListObj.name : 'Main Wish List');

      document.getElementById('renameWishListBtn').classList.toggle('hidden', activeWishListId === 'all');
      document.getElementById('deleteWishListBtn').classList.toggle('hidden', activeWishListId === 'all' || wishlists.length <= 1);
    }

    function createNewWishList() {
      const name = prompt('Enter a name for your new Wish List (e.g. "Commander Staples", "Elf Deck Upgrades", "Grails"):');
      if (!name || !name.trim()) return;
      const newList = { id: `wl-${Date.now()}`, name: name.trim() };
      wishlists.push(newList);
      activeWishListId = newList.id;
      saveState();
      renderWishListView();
    }

    function renameCurrentWishList() {
      if (activeWishListId === 'all') return;
      const listObj = wishlists.find(l => l.id === activeWishListId);
      if (!listObj) return;
      const nextName = prompt('Rename Wish List:', listObj.name);
      if (!nextName || !nextName.trim()) return;
      listObj.name = nextName.trim();
      saveState();
      renderWishListView();
    }

    function deleteCurrentWishList() {
      if (activeWishListId === 'all' || wishlists.length <= 1) return;
      const listObj = wishlists.find(l => l.id === activeWishListId);
      if (!listObj) return;
      const count = wishlist.filter(w => w.listId === listObj.id).length;
      if (!confirm(`Delete "${listObj.name}"${count > 0 ? ` and its ${count} target cards` : ''}?`)) return;
      wishlist = wishlist.filter(w => w.listId !== listObj.id);
      wishlists = wishlists.filter(l => l.id !== listObj.id);
      activeWishListId = wishlists[0].id;
      saveState();
      updateMarketDropBadge();
      renderWishListView();
    }

    function renderWishListView() {
      ensureWishListsIntegrity();
      renderWishListTabs();
      updateMarketDropBadge();
      const q = (document.getElementById('wishLocalSearch').value || '').toLowerCase();
      const vFilter = document.getElementById('wishVariantFilter')?.value || 'all';

      const filtered = wishlist.filter(w => {
        if (activeWishListId !== 'all' && w.listId !== activeWishListId) return false;
        if (!cardMatchesGameVariant(w, 'mtg', vFilter)) return false;
        if (q && !w.name.toLowerCase().includes(q) && !w.setName.toLowerCase().includes(q) && !w.setCode.toLowerCase().includes(q)) return false;
        return true;
      });

      const totalBudget = filtered.reduce((acc, w) => acc + Number(w.priceEur || 0), 0);
      document.getElementById('wishTotalBadge').textContent = `${filtered.length} ${filtered.length === 1 ? 'target' : 'targets'}`;
      document.getElementById('wishStatsSub').textContent = `Target Budget: €${totalBudget.toFixed(2)} • Track cards you want to buy or trade for`;

      const grid = document.getElementById('wishListGrid');
      if (!filtered.length) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:44px 12px; font-size:12px; color:var(--text-dim);">No cards in this Wish List yet. Click <strong>+ Add Card</strong> to search and add cards you're hunting!</div>`;
        return;
      }

      grid.innerHTML = filtered.map(item => {
        const isFoil = isFoilFinish(item.finish);
        const langObj = getLanguageFlagObj(item.language || 'EN');
        const listObj = wishlists.find(l => l.id === item.listId);
        const prevP = Number(item.prevPriceEur || 0);
        const curP = Number(item.priceEur || 0);
        const hasDrop = prevP > curP && curP > 0;
        const dropDiff = prevP - curP;
        const fallbackImg = makeFallbackCardArt(item.game, item.name, item.setCode, item.number, item.rarity);

        return `
          <div class="tcg-card">
            <div style="width:100%;">
              <div class="card-art-wrap ${isFoil ? 'foil-shimmer' : ''}">
                <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="handleSmartCardImgError(this, '${fallbackImg}')" />
                ${hasDrop
                  ? `<span class="drop-badge">↓ -€${dropDiff.toFixed(2)}</span>`
                  : `<span class="lang-flag-pill" title="Language: ${langObj.label}">${langObj.svg}</span>`
                }
                <button type="button" data-del-wish="${item.id}" title="Remove from Wish List" style="position:absolute; top:7px; right:7px; width:22px; height:22px; border-radius:50%; background:rgba(225,29,72,0.92); color:#fff; font-size:11px; font-weight:800;">✕</button>
                <div class="card-bottom-tags">
                  <span class="mini-tag">${item.finish || 'Non-Foil'}</span>
                  <span class="mini-tag neon">${item.setCode} #${item.number}</span>
                </div>
              </div>
              <div class="card-meta">
                <div class="card-name" title="${item.name}">${item.name}</div>
                <div class="card-set">${item.setName}${activeWishListId === 'all' && listObj ? ` • ★ ${listObj.name}` : ''}</div>
              </div>
            </div>
            <div class="card-footer" style="width:100%; gap:6px;">
              <div>
                <span class="card-price">${formatMoney(item.priceEur)}</span>
                ${hasDrop ? `<div class="mono" style="font-size:9.5px; color:var(--text-dim); text-decoration:line-through;">was €${prevP.toFixed(2)}</div>` : ''}
              </div>
              <button type="button" class="btn-neon" style="padding:5px 9px; font-size:11px;" data-acquire-wish="${item.id}">+ Acquired</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function acquireWishItem(wishId) {
      const idx = wishlist.findIndex(w => w.id === wishId);
      if (idx === -1) return;
      const item = wishlist[idx];
      const existing = cards.find(c =>
        c.game === item.game &&
        c.name === item.name &&
        c.setCode === item.setCode &&
        c.number === item.number &&
        (c.finish || 'Non-Foil') === (item.finish || 'Non-Foil') &&
        (c.language || 'EN') === (item.language || 'EN')
      );
      if (existing) {
        existing.qty += 1;
      } else {
        cards.unshift({
          id: `c-${Date.now()}`,
          game: item.game,
          apiSource: item.apiSource || 'scryfall',
          apiId: item.apiId || '',
          name: item.name,
          setName: item.setName,
          setCode: item.setCode,
          number: item.number,
          rarity: item.rarity,
          finish: item.finish || 'Non-Foil',
          language: item.language || 'EN',
          condition: 'NM',
          qty: 1,
          priceEur: item.priceEur || 0,
          typeLine: item.typeLine || '',
          cmc: item.cmc || 0,
          artist: item.artist || '',
          notes: 'Acquired from Wish List',
          binderId: '',
          forTrade: false,
          featuredShowcase: false,
          image: item.image
        });
      }
      wishlist.splice(idx, 1);
      saveState();
      updateMarketDropBadge();
      renderWishListView();
      renderGameHubs();
      alert(`Moved "${item.name}" to your ${GAMES[item.game].name} Collection!`);
    }

    // ==================== DECK BUILDER & AI DECK COACH + AI BUILDER BOT ====================
    function getOwnedQtyForCardName(game, cardName) {
      if (isUnlimitedBasicResource(game, cardName)) return 99;
      const clean = (cardName || '').toLowerCase().trim();
      return cards
        .filter(c => c.game === game && (c.name || '').toLowerCase().trim() === clean)
        .reduce((sum, c) => sum + Number(c.qty || 0), 0);
    }

    function computeDeckStats(deck) {
      const entries = deck.entries || [];
      let totalCards = 0;
      let ownedCards = 0;
      let missingCards = 0;
      let estValue = 0;
      let missingCost = 0;

      entries.forEach(e => {
        const reqQty = Number(e.qty || 1);
        const unitPrice = isUnlimitedBasicResource(deck.game, e.name) ? 0 : Number(e.priceEur || 0);
        const ownedHave = Math.min(reqQty, getOwnedQtyForCardName(deck.game, e.name));
        const miss = Math.max(0, reqQty - ownedHave);
        totalCards += reqQty;
        ownedCards += ownedHave;
        missingCards += miss;
        estValue += unitPrice * reqQty;
        missingCost += unitPrice * miss;
      });

      return { totalCards, ownedCards, missingCards, estValue, missingCost };
    }

    function renderDeckView() {
      const libEl = document.getElementById('deckLibraryView');
      const edEl = document.getElementById('deckEditorView');
      const sugFilterBar = document.getElementById('suggestedFilterBar');

      document.getElementById('deckModeMyBtn').classList.toggle('active', deckLibraryBrowseMode === 'my');
      document.getElementById('deckModeSugBtn').classList.toggle('active', deckLibraryBrowseMode === 'suggested');
      if (sugFilterBar) sugFilterBar.classList.toggle('hidden', deckLibraryBrowseMode !== 'suggested');

      if (deckViewSubMode !== 'editor') {
        libEl.classList.remove('hidden');
        edEl.classList.add('hidden');
        renderDeckShelf();
        return;
      }

      const deck = decks.find(d => d.id === activeDeckId);
      if (!deck) {
        deckViewSubMode = 'library';
        libEl.classList.remove('hidden');
        edEl.classList.add('hidden');
        renderDeckShelf();
        return;
      }

      libEl.classList.add('hidden');
      edEl.classList.remove('hidden');
      renderDeckEditor(deck);
    }

    function renderDeckShelf() {
      const grid = document.getElementById('deckShelfGrid');
      const heading = document.getElementById('deckShelfHeading');
      const subheading = document.getElementById('deckShelfSubheading');

      if (deckLibraryBrowseMode === 'suggested') {
        heading.textContent = 'Suggested Starter & Competitive Archetypes';
        subheading.textContent = 'Clone any suggested deck into your library and immediately see which cards you already own vs. need.';

        const styleFilter = document.getElementById('sugStyleFilter')?.value || 'all';
        let filteredSug = SUGGESTED_DECK_TEMPLATES.filter(t => {
          if (styleFilter === 'commander') return t.targetCount === 100;
          if (styleFilter === '60card') return t.targetCount === 60;
          if (styleFilter === 'aggro') return t.styleTag === 'aggro';
          if (styleFilter === 'control') return t.styleTag === 'control';
          return true;
        });

        if (suggestedShuffleSeed > 0 && filteredSug.length > 1) {
          const shift = suggestedShuffleSeed % filteredSug.length;
          filteredSug = [...filteredSug.slice(shift), ...filteredSug.slice(0, shift)];
        }

        if (!filteredSug.length) {
          grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:36px 12px; font-size:12px; color:var(--text-dim);">No suggested archetypes match that filter.</div>`;
          return;
        }

        grid.innerHTML = filteredSug.map(tpl => {
          const meta = GAMES[tpl.game] || GAMES.mtg;
          const stats = computeDeckStats(tpl);
          const pct = stats.totalCards > 0 ? Math.round((stats.ownedCards / stats.totalCards) * 100) : 0;
          return `
            <div class="hub-card ${meta.cls}" style="opacity:1;">
              <div class="hub-top">
                <div class="hub-title-wrap">
                  <span class="badge-game ${meta.badgeCls}">${meta.short}</span>
                  <span class="hub-title" style="font-size:15px;">${tpl.name}</span>
                </div>
                <span class="mini-tag">${tpl.format}</span>
              </div>
              <div style="font-size:11px; color:var(--text-muted);">${tpl.notes}</div>
              <div>
                <div style="display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:11px;">
                  <span>You Own: <strong style="color:var(--emerald);">${stats.ownedCards}/${stats.totalCards}</strong> (${pct}%)</span>
                  <span style="color:var(--neon);">€${stats.estValue.toFixed(2)}</span>
                </div>
                <div class="match-bar-track"><div class="match-bar-fill" style="width:${pct}%;"></div></div>
              </div>
              <div class="hub-bot">
                <span>Missing: €${stats.missingCost.toFixed(2)}</span>
                <button type="button" class="btn-neon" style="padding:4px 10px; font-size:11px;" data-clone-sug="${tpl.id}">+ Copy to My Decks</button>
              </div>
            </div>
          `;
        }).join('');
        return;
      }

      heading.textContent = 'Deck Builder & Collection Checker';
      subheading.textContent = 'Build Commander, 60-card and Limited decks and see immediately which cards you own vs. need.';

      const filtered = decks;
      if (!filtered.length) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:44px 12px; font-size:12px; color:var(--text-dim);">No decks created yet. Click <strong>+ New Deck</strong> or explore <strong>✦ Suggested Decks</strong> above!</div>`;
        return;
      }

      grid.innerHTML = filtered.map(deck => {
        const meta = GAMES[deck.game] || GAMES.mtg;
        const stats = computeDeckStats(deck);
        const pct = stats.totalCards > 0 ? Math.min(100, Math.round((stats.ownedCards / stats.totalCards) * 100)) : 0;
        return `
          <div class="hub-card ${meta.cls}" style="opacity:1;">
            <div class="hub-top">
              <div class="hub-title-wrap">
                <span class="badge-game ${meta.badgeCls}">${meta.short}</span>
                <span class="hub-title" style="font-size:15px;">${deck.name}</span>
              </div>
              <span class="mini-tag">${stats.totalCards}/${deck.targetCount}</span>
            </div>
            <div style="font-size:11px; color:var(--text-muted);">${deck.notes || deck.format}</div>
            <div>
              <div style="display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:11px;">
                <span>Owned: <strong style="color:var(--emerald);">${stats.ownedCards}</strong> • Missing: <strong style="color:var(--danger);">${stats.missingCards}</strong></span>
                <span style="color:var(--neon);">€${stats.estValue.toFixed(2)}</span>
              </div>
              <div class="match-bar-track"><div class="match-bar-fill" style="width:${pct}%;"></div></div>
            </div>
            <div class="hub-bot">
              <span>${pct}% Complete</span>
              <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:11px; color:var(--neon);" data-open-deck="${deck.id}">Open Builder →</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderBasicResourcesPanel(deck) {
      const box = document.getElementById('basicResourcesBox');
      const title = document.getElementById('basicResourcesTitle');
      const sel = document.getElementById('basicResourceSelect');
      const qtyInput = document.getElementById('basicResourceQtyInput');
      const basics = BASIC_RESOURCES[deck.game];

      if (!basics || !basics.length) {
        box.classList.add('hidden');
        return;
      }

      box.classList.remove('hidden');
      title.textContent = '⛰ Quick Add Basic Lands (Auto-Owned)';
      sel.innerHTML = basics.map((b, idx) => `<option value="${idx}">${b.name} (${b.colorTag})</option>`).join('');
      if (qtyInput && !qtyInput.value) qtyInput.value = '1';
    }

    function renderDeckEditor(deck) {
      const meta = GAMES[deck.game] || GAMES.mtg;
      const stats = computeDeckStats(deck);

      const gBadge = document.getElementById('deckEditorGameBadge');
      gBadge.className = `badge-game ${meta.badgeCls}`;
      gBadge.textContent = meta.short;
      document.getElementById('deckFormatBadge').textContent = deck.format;
      document.getElementById('deckEditorTitle').textContent = deck.name;
      document.getElementById('deckEditorStats').textContent = `${stats.totalCards} / ${deck.targetCount} cards • Owned: ${stats.ownedCards} • Missing: ${stats.missingCards} (Est. €${stats.missingCost.toFixed(2)}) • Total Value: €${stats.estValue.toFixed(2)}`;
      document.getElementById('deckNotesInput').value = deck.notes || '';

      renderBasicResourcesPanel(deck);

      const buckets = [0, 0, 0, 0, 0, 0, 0];
      (deck.entries || []).forEach(e => {
        if (isUnlimitedBasicResource(deck.game, e.name)) return;
        const c = Math.min(6, Math.max(0, Math.round(Number(e.cmc || 0))));
        buckets[c] += Number(e.qty || 1);
      });
      const maxBucket = Math.max(1, ...buckets);
      document.getElementById('deckCurveBars').innerHTML = buckets.map((cnt, idx) => {
        const hPct = Math.round((cnt / maxBucket) * 44);
        return `
          <div class="curve-col">
            <span class="mono" style="font-size:9px; color:var(--text-muted);">${cnt}</span>
            <div class="curve-bar-fill" style="height:${Math.max(3, hPct)}px;"></div>
            <span class="mono" style="font-size:9px; color:var(--text-dim);">${idx === 6 ? '6+' : idx}</span>
          </div>
        `;
      }).join('');

      const rowsEl = document.getElementById('deckCardRows');
      if (!deck.entries || !deck.entries.length) {
        rowsEl.innerHTML = `<div style="text-align:center; padding:32px 12px; font-size:12px; color:var(--text-dim);">Your decklist is empty. Use the panel on the right to add cards from your Vault, Live API, or AI Bot!</div>`;
      } else {
        rowsEl.innerHTML = deck.entries.map((entry, idx) => {
          const isBasic = isUnlimitedBasicResource(deck.game, entry.name);
          const ownedQty = getOwnedQtyForCardName(deck.game, entry.name);
          const statusCls = (isBasic || ownedQty >= entry.qty) ? 'deck-status-owned' : (ownedQty > 0 ? 'deck-status-partial' : 'deck-status-missing');
          const statusLabel = isBasic ? 'Basic Land (Owned)' : `Own ${ownedQty}/${entry.qty}`;
          const unitP = isBasic ? 0 : Number(entry.priceEur || 0);
          return `
            <div class="deck-row" data-hover-game="${deck.game}" data-hover-name="${entry.name}" data-hover-set="${entry.setCode || ''}" data-hover-num="${entry.number || ''}" data-hover-price="${unitP}" data-hover-img="${entry.image || ''}">
              <div style="display:flex; align-items:center; gap:9px; min-width:0;">
                <span class="deck-status-dot ${statusCls}" title="${statusLabel}"></span>
                <div style="min-width:0;">
                  <div class="deck-hover-name" style="font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${entry.name}</div>
                  <div class="mono" style="font-size:10px; color:var(--text-muted);">${entry.setCode || ''} • ${statusLabel} • ${isBasic ? 'Free' : '€' + unitP.toFixed(2)}</div>
                </div>
              </div>
              <div style="display:flex; align-items:center; gap:5px; flex-shrink:0;">
                <button type="button" class="btn-secondary" style="padding:2px 7px;" data-deck-qty="${idx}" data-delta="-1">−</button>
                <span class="mono" style="font-size:12px; font-weight:800; min-width:18px; text-align:center;">${entry.qty}</span>
                <button type="button" class="btn-secondary" style="padding:2px 7px;" data-deck-qty="${idx}" data-delta="1">+</button>
              </div>
            </div>
          `;
        }).join('');
      }

      document.getElementById('deckSrcColBtn').classList.toggle('active', deckAddSource === 'vault');
      document.getElementById('deckSrcApiBtn').classList.toggle('active', deckAddSource === 'api');
      document.getElementById('deckSrcAiBtn').classList.toggle('active', deckAddSource === 'ai');

      const stdSearchRow = document.getElementById('deckStandardSearchRow');
      const aiBotPanel = document.getElementById('deckAiBotPanel');

      if (deckAddSource === 'ai') {
        stdSearchRow.classList.add('hidden');
        aiBotPanel.classList.remove('hidden');
        renderAiBotSuggestionsList(deck);
      } else {
        stdSearchRow.classList.remove('hidden');
        aiBotPanel.classList.add('hidden');
        if (deckAddSource === 'vault') renderDeckVaultPicker(deck);
      }
    }

    function detectDeckColorIdentity(deck) {
      const text = `${deck.name} ${deck.notes || ''} ${(deck.entries || []).map(e => e.name).join(' ')}`.toLowerCase();
      const colors = new Set();
      if (/white|plains|azorius|boros|selesnya|orzhov|esper|bant|mardu|jeskai|abzan|naya|angel|soldier/.test(text)) colors.add('w');
      if (/blue|island|dimir|izzet|simic|azorius|esper|grixis|temur|bant|jeskai|sultai|ninja|yuriko|counterspell|brainstorm|artifact/.test(text)) colors.add('u');
      if (/black|swamp|rakdos|dimir|golgari|orzhov|grixis|jund|mardu|abzan|sultai|reanimate|zombie|vampire|demon|fatal push/.test(text)) colors.add('b');
      if (/red|mountain|rakdos|izzet|boros|gruul|grixis|jund|temur|mardu|naya|jeskai|goblin|burn|lightning bolt|krenko|dragon/.test(text)) colors.add('r');
      if (/green|forest|golgari|simic|selesnya|gruul|jund|temur|bant|abzan|naya|sultai|elf|elves|llanowar|lathril|craterhoof|ramp/.test(text)) colors.add('g');
      return Array.from(colors);
    }

    async function runAiDeckBuilderBot(promptText) {
      const deck = decks.find(d => d.id === activeDeckId);
      if (!deck) return;
      const msgEl = document.getElementById('deckAiBotMessage');
      const pickerEl = document.getElementById('deckPickerResults');
      const rawPrompt = (promptText || '').trim();
      if (!rawPrompt) return;

      const low = rawPrompt.toLowerCase();
      const detectedColors = detectDeckColorIdentity(deck);
      const idStr = detectedColors.length ? `id<=${detectedColors.join('')}` : '';

      if (/auto-?balance|auto-?fill|basic lands/.test(low)) {
        const targetLands = deck.targetCount === 100 ? 36 : (deck.targetCount === 60 ? 22 : 17);
        const currentLands = (deck.entries || []).filter(e => isUnlimitedBasicResource(deck.game, e.name)).reduce((s, e) => s + Number(e.qty || 0), 0);
        const needed = Math.max(0, targetLands - currentLands);
        if (needed === 0) {
          msgEl.innerHTML = `Your deck already has <strong>${currentLands} basic lands</strong>, which matches the target for a ${deck.targetCount}-card deck!`;
          return;
        }
        const colorToLand = { w: 'Plains', u: 'Island', b: 'Swamp', r: 'Mountain', g: 'Forest' };
        const chosenLands = detectedColors.length ? detectedColors.map(c => colorToLand[c]) : ['Forest', 'Mountain'];
        const perLand = Math.max(1, Math.floor(needed / chosenLands.length));

        chosenLands.forEach((landName, i) => {
          const addCount = i === chosenLands.length - 1 ? Math.max(1, needed - perLand * (chosenLands.length - 1)) : perLand;
          const bInfo = BASIC_RESOURCES.mtg.find(b => b.name === landName);
          if (bInfo) {
            const existing = deck.entries.find(e => e.name === bInfo.name);
            if (existing) existing.qty += addCount;
            else deck.entries.push({ name: bInfo.name, setCode: bInfo.setCode, number: bInfo.number, qty: addCount, cmc: 0, priceEur: 0, image: bInfo.image });
          }
        });
        saveState();
        renderDeckEditor(deck);
        msgEl.innerHTML = `✅ Added <strong>${needed} basic lands</strong> (${chosenLands.join(', ')}) tailored to your deck's colors!`;
        return;
      }

      if (/from my vault|own vault|my collection/.test(low)) {
        const vaultMatches = cards
          .filter(c => c.game === 'mtg' && !(deck.entries || []).some(e => e.name.toLowerCase() === c.name.toLowerCase()))
          .slice(0, 12);
        window._aiBotSuggestions = vaultMatches.map(c => ({
          name: c.name, setCode: c.setCode, number: c.number, cmc: c.cmc || 2, priceEur: c.priceEur || 0, image: c.image, reason: 'In Your Vault'
        }));
        msgEl.innerHTML = vaultMatches.length
          ? `📦 Found <strong>${vaultMatches.length} cards in your Vault</strong> not yet in this deck. Click <strong>+ Add</strong> on any card below:`
          : `All cards in your Vault are already in this deck or your Vault is empty!`;
        renderAiBotSuggestionsList(deck);
        return;
      }

      msgEl.innerHTML = `<span class="mono" style="color:var(--neon);">🤖 Analyzing "${deck.name}" &amp; querying Scryfall...</span>`;
      pickerEl.innerHTML = '';

      let scryQuery = '';
      let explanation = '';

      if (/ramp|mana rock|acceler/.test(low)) {
        scryQuery = `(otag:ramp OR t:artifact cmc<=2 o:"add {") ${idStr} f:commander -is:digital`;
        explanation = `⚡ Here are top <strong>Ramp &amp; Mana Acceleration</strong> cards legal in your colors (${detectedColors.length ? detectedColors.join('').toUpperCase() : 'All'}):`;
      } else if (/draw|advantage|cantrip/.test(low)) {
        scryQuery = `(otag:draw OR o:"draw two cards" OR o:"draw cards") ${idStr} f:commander -is:digital`;
        explanation = `📖 Here are top <strong>Card Draw &amp; Advantage</strong> engines for your deck:`;
      } else if (/removal|wipe|destroy|exile|interaction/.test(low)) {
        scryQuery = `(otag:removal OR o:"destroy target" OR o:"exile target") cmc<=4 ${idStr} f:commander -is:digital`;
        explanation = `🗡 Here are efficient <strong>Removal &amp; Interaction</strong> spells in your colors:`;
      } else {
        const cleanKeywords = rawPrompt
          .replace(/suggest|add|find|cards|for|my|deck|with|some|good|best|in/gi, '')
          .trim();
        scryQuery = `${cleanKeywords || 'cmc<=3'} ${idStr} f:commander -is:digital`.trim();
        explanation = `✨ Top Scryfall matches for <strong>"${cleanKeywords || rawPrompt}"</strong> in your deck's colors:`;
      }

      try {
        const res = await fetch(`https://api.scryfall.com/cards/search?q=${encodeURIComponent(scryQuery)}&order=edhrec`);
        if (!res.ok) throw new Error('No matches');
        const data = await res.json();
        const items = (data.data || []).slice(0, 12).map(c => ({
          name: c.name,
          setCode: c.set.toUpperCase(),
          number: c.collector_number,
          cmc: Number(c.cmc || 0),
          priceEur: parseFloat(c.prices?.eur || c.prices?.eur_foil || 0),
          image: c.image_uris?.normal || c.card_faces?.[0]?.image_uris?.normal || makeFallbackCardArt('mtg', c.name, c.set.toUpperCase(), c.collector_number, c.rarity),
          reason: c.type_line || 'AI Pick'
        }));
        window._aiBotSuggestions = items;
        msgEl.innerHTML = explanation;
        renderAiBotSuggestionsList(deck);
      } catch (err) {
        msgEl.innerHTML = `Could not find exact Scryfall matches for that phrasing. Try keywords like <em>"goblin"</em>, <em>"elf"</em>, <em>"artifact"</em>, or click one of the preset buttons above.`;
      }
    }

    function renderAiBotSuggestionsList(deck) {
      const pickerEl = document.getElementById('deckPickerResults');
      const items = window._aiBotSuggestions || [];
      if (!items.length) {
        pickerEl.innerHTML = '';
        return;
      }
      pickerEl.innerHTML = items.map((item, idx) => {
        const ownedQty = getOwnedQtyForCardName(deck.game, item.name);
        return `
          <div class="deck-row" data-hover-game="${deck.game}" data-hover-name="${item.name}" data-hover-set="${item.setCode || ''}" data-hover-num="${item.number || ''}" data-hover-price="${item.priceEur || 0}" data-hover-img="${item.image || ''}">
            <div style="min-width:0;">
              <div class="deck-hover-name" style="font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.name}</div>
              <div class="mono" style="font-size:10px; color:var(--text-muted);">${item.setCode} • ${ownedQty > 0 ? `<span style="color:var(--emerald);">Own ×${ownedQty}</span>` : 'Need'} • €${Number(item.priceEur || 0).toFixed(2)}</div>
            </div>
            <button type="button" class="btn-neon" style="padding:4px 10px; font-size:11px; flex-shrink:0;" data-add-aibot-idx="${idx}">+ Add</button>
          </div>
        `;
      }).join('');
    }

    function runAiDeckCoachEvaluation(deck) {
      const panel = document.getElementById('aiDeckCoachPanel');
      const headline = document.getElementById('aiCoachHeadline');
      const summary = document.getElementById('aiCoachSummary');
      const grid = document.getElementById('aiCoachTipsGrid');
      if (!panel || !deck) return;

      const stats = computeDeckStats(deck);
      const target = Number(deck.targetCount || 100);
      const entries = deck.entries || [];

      let nonLandCount = 0;
      let totalCmc = 0;
      let basicLandCount = 0;
      let lowDropCount = 0;
      let highDropCount = 0;

      entries.forEach(e => {
        const q = Number(e.qty || 1);
        const cmc = Number(e.cmc || 0);
        if (isUnlimitedBasicResource(deck.game, e.name)) {
          basicLandCount += q;
        } else {
          nonLandCount += q;
          totalCmc += cmc * q;
          if (cmc <= 2) lowDropCount += q;
          if (cmc >= 5) highDropCount += q;
        }
      });

      const avgCmc = nonLandCount > 0 ? (totalCmc / nonLandCount) : 0;
      const tips = [];

      const diff = target - stats.totalCards;
      if (diff > 0) {
        tips.push({
          title: `📏 Deck Size (${stats.totalCards}/${target})`,
          body: `You still need <strong>${diff} more cards</strong> to reach a legal ${deck.format} list.`
        });
      } else if (diff < 0) {
        tips.push({
          title: `✂️ Trim Excess (${stats.totalCards}/${target})`,
          body: `Your list is <strong>${Math.abs(diff)} cards over</strong> the ${target}-card limit. Cut your highest-CMC situational cards.`
        });
      } else {
        tips.push({
          title: `✅ Legal Card Count (${stats.totalCards}/${target})`,
          body: `Exact card count achieved for <strong>${deck.format}</strong>.`
        });
      }

      const recLands = target === 100 ? 36 : (target === 60 ? 22 : 17);
      if (basicLandCount < recLands - 6) {
        tips.push({
          title: `⛰ Mana / Land Ratio (${basicLandCount} basics)`,
          body: `For a ${target}-card deck, aim for around <strong>${recLands} total lands</strong> (including duals/utility lands) to avoid mana screw.`
        });
      } else {
        tips.push({
          title: `⛰ Mana Base (${basicLandCount} basics)`,
          body: `Healthy basic land foundation for ${deck.format}. Consider adding dual lands or mana rocks if playing 2+ colors.`
        });
      }

      if (avgCmc > 3.4) {
        tips.push({
          title: `⚡ High Mana Curve (Avg ${avgCmc.toFixed(2)} CMC)`,
          body: `You have <strong>${highDropCount} spells costing 5+ mana</strong>. Add 1–2 CMC ramp spells or cheaper interaction so your early turns aren't slow.`
        });
      } else {
        tips.push({
          title: `⚡ Smooth Mana Curve (Avg ${avgCmc.toFixed(2)} CMC)`,
          body: `Great pacing with <strong>${lowDropCount} low-cost plays (0–2 CMC)</strong> to keep your early game proactive.`
        });
      }

      const ownPct = stats.totalCards > 0 ? Math.round((stats.ownedCards / stats.totalCards) * 100) : 0;
      tips.push({
        title: `📦 Collection Readiness (${ownPct}%)`,
        body: stats.missingCards > 0
          ? `You already own <strong>${stats.ownedCards}</strong> cards. The remaining <strong>${stats.missingCards} missing cards</strong> cost approx. <strong>€${stats.missingCost.toFixed(2)}</strong>.`
          : `You own <strong>100%</strong> of the cards in this decklist — ready to sleeve and play!`
      });

      headline.textContent = `AI Coach Report: ${deck.name}`;
      summary.innerHTML = `Analyzed <strong>${stats.totalCards} cards</strong> (${deck.format}) • Average non-land mana value: <strong>${avgCmc.toFixed(2)}</strong> • Estimated deck value: <strong>€${stats.estValue.toFixed(2)}</strong>.`;
      grid.innerHTML = tips.map(t => `
        <div class="ai-coach-tip">
          <div style="font-weight:800; color:var(--neon); margin-bottom:4px;">${t.title}</div>
          <div style="color:var(--text-muted);">${t.body}</div>
        </div>
      `).join('');

      panel.classList.remove('hidden');
    }

    function renderDeckVaultPicker(deck) {
      const q = (document.getElementById('deckAddSearchInput').value || '').toLowerCase();
      const pickerEl = document.getElementById('deckPickerResults');
      const vaultCards = cards.filter(c => {
        if (c.game !== deck.game) return false;
        if (q && !c.name.toLowerCase().includes(q) && !c.setCode.toLowerCase().includes(q)) return false;
        return true;
      }).slice(0, 30);

      if (!vaultCards.length) {
        pickerEl.innerHTML = `<div style="text-align:center; padding:26px 10px; font-size:12px; color:var(--text-dim);">No matching ${GAMES[deck.game].name} cards in your Vault. Switch to <strong>Live API</strong> or <strong>🤖 AI Bot</strong> above to add any card!</div>`;
        return;
      }

      pickerEl.innerHTML = vaultCards.map(c => `
        <div class="deck-row" data-hover-game="${c.game}" data-hover-name="${c.name}" data-hover-set="${c.setCode || ''}" data-hover-num="${c.number || ''}" data-hover-price="${c.priceEur || 0}" data-hover-img="${c.image || ''}">
          <div style="min-width:0;">
            <div class="deck-hover-name" style="font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${c.name}</div>
            <div class="mono" style="font-size:10px; color:var(--text-muted);">${c.setCode} #${c.number} • Own ×${c.qty} • €${Number(c.priceEur || 0).toFixed(2)}</div>
          </div>
          <button type="button" class="btn-neon" style="padding:4px 10px; font-size:11px; flex-shrink:0;" data-add-vault-card="${c.id}">+ Add</button>
        </div>
      `).join('');
    }

    async function searchDeckApiCards(deck) {
      const q = (document.getElementById('deckAddSearchInput').value || '').trim();
      if (!q) return;
      const pickerEl = document.getElementById('deckPickerResults');
      pickerEl.innerHTML = `<div class="mono" style="text-align:center; padding:26px; font-size:11px; color:var(--neon);">Searching ${GAMES[deck.game].name} API...</div>`;

      try {
        let items = [];
        const res = await fetch(`https://api.scryfall.com/cards/search?q=${encodeURIComponent(q)}+-is:digital`);
        if (res.ok) {
          const data = await res.json();
          items = (data.data || []).slice(0, 20).map(c => ({
            name: c.name,
            setCode: c.set.toUpperCase(),
            number: c.collector_number,
            cmc: Number(c.cmc || 0),
            priceEur: parseFloat(c.prices?.eur || c.prices?.eur_foil || 0),
            image: c.image_uris?.normal || c.card_faces?.[0]?.image_uris?.normal || makeFallbackCardArt('mtg', c.name, c.set.toUpperCase(), c.collector_number, c.rarity)
          }));
        }

        window._deckApiCandidates = items;
        if (!items.length) {
          pickerEl.innerHTML = `<div style="text-align:center; padding:24px; font-size:12px; color:var(--text-dim);">No cards found for "${q}".</div>`;
          return;
        }

        pickerEl.innerHTML = items.map((item, idx) => {
          const ownedQty = getOwnedQtyForCardName(deck.game, item.name);
          return `
            <div class="deck-row" data-hover-game="${deck.game}" data-hover-name="${item.name}" data-hover-set="${item.setCode || ''}" data-hover-num="${item.number || ''}" data-hover-price="${item.priceEur || 0}" data-hover-img="${item.image || ''}">
              <div style="min-width:0;">
                <div class="deck-hover-name" style="font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.name}</div>
                <div class="mono" style="font-size:10px; color:var(--text-muted);">${item.setCode} #${item.number} • ${ownedQty > 0 ? `<span style="color:var(--emerald);">Own ×${ownedQty}</span>` : 'Missing'} • €${Number(item.priceEur || 0).toFixed(2)}</div>
              </div>
              <button type="button" class="btn-neon" style="padding:4px 10px; font-size:11px; flex-shrink:0;" data-add-deckapi-idx="${idx}">+ Add</button>
            </div>
          `;
        }).join('');
      } catch (e) {
        pickerEl.innerHTML = `<div style="text-align:center; padding:24px; font-size:12px; color:var(--danger);">API lookup error. Try again.</div>`;
      }
    }

    function addCardEntryToDeck(deck, entryObj, qtyToAdd = 1) {
      if (!deck.entries) deck.entries = [];
      const addAmount = Math.max(1, Number(qtyToAdd || 1));
      const existing = deck.entries.find(e => e.name.toLowerCase() === entryObj.name.toLowerCase());
      if (existing) {
        existing.qty += addAmount;
        if (!existing.image && entryObj.image) existing.image = entryObj.image;
      } else {
        deck.entries.push({
          name: entryObj.name,
          setCode: entryObj.setCode || '',
          number: entryObj.number || '',
          qty: addAmount,
          cmc: Number(entryObj.cmc || 0),
          priceEur: isUnlimitedBasicResource(deck.game, entryObj.name) ? 0 : Number(entryObj.priceEur || 0),
          image: entryObj.image || ''
        });
      }
      saveState();
      renderDeckEditor(deck);
      if (activeTab === 'collection') renderCollection();
    }

    // ==================== MARKET RADAR & SALES LEDGER HUB ====================
    function setMarketSubTab(sub) {
      marketSubTab = sub;
      document.getElementById('mktTabRadarBtn').classList.toggle('active', sub === 'radar');
      document.getElementById('mktTabSalesBtn').classList.toggle('active', sub === 'sales');
      document.getElementById('marketRadarSubView').classList.toggle('hidden', sub !== 'radar');
      document.getElementById('marketSalesSubView').classList.toggle('hidden', sub !== 'sales');
      document.getElementById('mktSalesTopActions').classList.toggle('hidden', sub !== 'sales');
      if (sub === 'sales') renderMarketSalesLedger();
      else renderMarketRadarSubView();
    }

    function renderMarketView() {
      updateMarketDropBadge();
      setMarketSubTab(marketSubTab);
    }

    function renderMarketRadarSubView() {
      const wishTotal = wishlist.reduce((acc, w) => acc + Number(w.priceEur || 0), 0);
      const decksMissingTotal = decks.reduce((acc, d) => acc + computeDeckStats(d).missingCost, 0);
      const drops = wishlist.filter(w => Number(w.prevPriceEur || 0) > Number(w.priceEur || 0));
      const totalSavedOnDrops = drops.reduce((acc, w) => acc + (Number(w.prevPriceEur || 0) - Number(w.priceEur || 0)), 0);

      document.getElementById('marketBudgetKpis').innerHTML = `
        <div class="market-kpi-card">
          <div class="market-kpi-label">Total Wish List Budget (${wishlists.length} lists)</div>
          <div class="market-kpi-val" style="color:var(--neon);">€${wishTotal.toFixed(2)}</div>
          <div class="market-kpi-sub">${wishlist.length} chase cards tracked across all lists</div>
        </div>
        <div class="market-kpi-card">
          <div class="market-kpi-label">Missing Deck Cards Cost</div>
          <div class="market-kpi-val" style="color:var(--mtg);">€${decksMissingTotal.toFixed(2)}</div>
          <div class="market-kpi-sub">Across ${decks.length} active decks</div>
        </div>
        <div class="market-kpi-card">
          <div class="market-kpi-label">Wish List Price Drops</div>
          <div class="market-kpi-val pos">${drops.length} ${drops.length === 1 ? 'card' : 'cards'}</div>
          <div class="market-kpi-sub">Total drop savings: €${totalSavedOnDrops.toFixed(2)}</div>
        </div>
      `;

      document.getElementById('marketDropCountBadge').textContent = `${drops.length} drops`;
      const dropsGrid = document.getElementById('marketDropsGrid');
      if (!drops.length) {
        dropsGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:28px 12px; font-size:12px; color:var(--text-dim); background:var(--bg-input); border:1px solid var(--border); border-radius:12px;">No price drops detected right now. Click <strong>↻ Check Price Drops</strong> to compare your Wish List cards against live prices!</div>`;
      } else {
        dropsGrid.innerHTML = drops.map(item => {
          const dropVal = Number(item.prevPriceEur || 0) - Number(item.priceEur || 0);
          const fallbackImg = makeFallbackCardArt(item.game, item.name, item.setCode, item.number, item.rarity);
          return `
            <div class="tcg-card">
              <div>
                <div class="card-art-wrap">
                  <img src="${item.image}" loading="lazy" onerror="handleSmartCardImgError(this, '${fallbackImg}')" />
                  <span class="drop-badge">↓ -€${dropVal.toFixed(2)}</span>
                  <div class="card-bottom-tags">
                    <span class="mini-tag">${GAMES[item.game]?.short || ''}</span>
                    <span class="mini-tag neon">${item.setCode} #${item.number}</span>
                  </div>
                </div>
                <div class="card-meta">
                  <div class="card-name">${item.name}</div>
                  <div class="card-set">Was €${Number(item.prevPriceEur).toFixed(2)}</div>
                </div>
              </div>
              <div class="card-footer">
                <span class="card-price">€${Number(item.priceEur).toFixed(2)}</span>
                <button type="button" class="btn-neon" style="padding:4px 9px; font-size:11px;" data-acquire-wish="${item.id}">+ Buy / Own</button>
              </div>
            </div>
          `;
        }).join('');
      }

      if (!marketFeedItems.length) loadMarketMoversFeed();
    }

    function renderMarketSalesLedger() {
      const q = (document.getElementById('salesSearchInput')?.value || '').toLowerCase();
      const statusF = document.getElementById('salesFilterStatus')?.value || 'all';
      const condF = document.getElementById('salesFilterCondition')?.value || 'all';
      const sortF = document.getElementById('salesSortSelect')?.value || 'recent';

      let listedCount = 0, listedUnits = 0, stockValue = 0, soldTotal = 0, soldUnits = 0, netProfitSold = 0;

      marketListings.forEach(item => {
        const qty = Number(item.qty || 1);
        const ask = Number(item.askingPrice || 0);
        const cost = Number(item.buyCost || 0);
        const netUnit = ask * 0.95 - cost;

        if (item.status === 'listed' || item.status === 'reserved') {
          listedCount += 1;
          listedUnits += qty;
          stockValue += ask * qty;
        } else if (item.status === 'sold') {
          soldUnits += qty;
          soldTotal += ask * qty;
          netProfitSold += netUnit * qty;
        }
      });

      document.getElementById('salesKpiListedCount').textContent = String(listedCount);
      document.getElementById('salesKpiListedUnits').textContent = `${listedUnits} units available`;
      document.getElementById('salesKpiStockValue').textContent = `€${stockValue.toFixed(2)}`;
      document.getElementById('salesKpiSoldTotal').textContent = `€${soldTotal.toFixed(2)}`;
      document.getElementById('salesKpiSoldCount').textContent = `${soldUnits} units sold`;
      const profitEl = document.getElementById('salesKpiNetProfit');
      profitEl.textContent = `${netProfitSold >= 0 ? '+' : ''}€${netProfitSold.toFixed(2)}`;
      profitEl.style.color = netProfitSold >= 0 ? 'var(--emerald)' : 'var(--danger)';

      let filtered = marketListings.filter(item => {
        if (statusF !== 'all' && item.status !== statusF) return false;
        if (condF !== 'all' && item.condition !== condF) return false;
        if (q && !(item.name || '').toLowerCase().includes(q) && !(item.setLabel || '').toLowerCase().includes(q) && !(item.notes || '').toLowerCase().includes(q)) return false;
        return true;
      });

      if (sortF === 'price_desc') filtered.sort((a, b) => Number(b.askingPrice || 0) - Number(a.askingPrice || 0));
      else if (sortF === 'price_asc') filtered.sort((a, b) => Number(a.askingPrice || 0) - Number(b.askingPrice || 0));
      else if (sortF === 'diff_desc') filtered.sort((a, b) => (Number(b.askingPrice || 0) - Number(b.trendPrice || 0)) - (Number(a.askingPrice || 0) - Number(a.trendPrice || 0)));

      const tbody = document.getElementById('salesLedgerTableBody');
      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:38px 14px; color:var(--text-dim);">No listings found. Click <strong>+ List Card for Sale</strong> to add cards from your Vault or manually!</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(item => {
        const meta = GAMES[item.game] || GAMES.mtg;
        const langObj = getLanguageFlagObj(item.language || 'EN');
        const ask = Number(item.askingPrice || 0);
        const trend = Number(item.trendPrice || 0);
        const cost = Number(item.buyCost || 0);
        const qty = Number(item.qty || 1);
        const netTotal = (ask * 0.95 - cost) * qty;

        let trendTag = `<span class="mono" style="color:var(--text-dim);">—</span>`;
        if (trend > 0) {
          const diffPct = ((ask - trend) / trend) * 100;
          const sign = diffPct > 0 ? '+' : '';
          const col = diffPct <= 0 ? 'var(--emerald)' : '#fb923c';
          trendTag = `<div class="mono">€${trend.toFixed(2)}</div><div class="mono" style="font-size:10px; color:${col};">${sign}${diffPct.toFixed(0)}%</div>`;
        }

        const statusBadge = item.status === 'sold'
          ? `<span class="status-pill status-sold">Sold</span>`
          : item.status === 'reserved'
            ? `<span class="status-pill status-reserved">Reserved</span>`
            : `<span class="status-pill status-listed">For Sale</span>`;

        return `
          <tr>
            <td>
              <div style="font-weight:700; color:#fff;">${item.name}</div>
              <div style="font-size:10.5px; color:var(--text-dim);">${item.setLabel || ''}${item.notes ? ` • ${item.notes}` : ''}</div>
            </td>
            <td><span class="badge-game ${meta.badgeCls}">${meta.short}</span></td>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${langObj.svg} <span class="mono">${item.condition || 'NM'}</span></span></td>
            <td class="text-right mono" style="font-weight:700;">${qty}</td>
            <td class="text-right mono" style="font-weight:800; color:var(--neon);">€${ask.toFixed(2)}</td>
            <td class="text-right">${trendTag}</td>
            <td class="text-right mono" style="font-weight:700; color:${netTotal >= 0 ? 'var(--emerald)' : 'var(--danger)'};">${netTotal >= 0 ? '+' : ''}€${netTotal.toFixed(2)}</td>
            <td>${statusBadge}</td>
            <td class="text-right">
              <div style="display:inline-flex; gap:5px;">
                ${item.status !== 'sold' ? `<button type="button" class="mkt-action-btn" data-mkt-sold="${item.id}" title="Mark as Sold">✓ Sold</button>` : ''}
                <button type="button" class="mkt-action-btn" data-mkt-edit="${item.id}" title="Edit Listing">✎</button>
                <button type="button" class="mkt-action-btn del" data-mkt-del="${item.id}" title="Delete Listing">✕</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    function openMarketListingModal(editId = null) {
      const sel = document.getElementById('mktVaultQuickPick');
      sel.innerHTML = `<option value="">-- Enter manually or choose a card from your Vault --</option>` +
        cards.map(c => `<option value="${c.id}">[${GAMES[c.game]?.short || ''}] ${c.name} (${c.setCode} #${c.number}) • €${Number(c.priceEur || 0).toFixed(2)}</option>`).join('');

      if (editId) {
        const item = marketListings.find(m => m.id === editId);
        if (!item) return;
        document.getElementById('mktModalTitle').textContent = 'Edit Sale Listing';
        document.getElementById('mktEditId').value = item.id;
        document.getElementById('mktInputName').value = item.name || '';
        document.getElementById('mktInputSet').value = item.setLabel || '';
        document.getElementById('mktInputGame').value = item.game || 'mtg';
        document.getElementById('mktInputStatus').value = item.status || 'listed';
        document.getElementById('mktInputCond').value = item.condition || 'NM';
        document.getElementById('mktInputLang').value = item.language || 'EN';
        document.getElementById('mktInputQty').value = item.qty || 1;
        document.getElementById('mktInputPrice').value = Number(item.askingPrice || 0).toFixed(2);
        document.getElementById('mktInputTrend').value = item.trendPrice ? Number(item.trendPrice).toFixed(2) : '';
        document.getElementById('mktInputCost').value = Number(item.buyCost || 0).toFixed(2);
        document.getElementById('mktInputNotes').value = item.notes || '';
      } else {
        document.getElementById('mktModalTitle').textContent = 'List Card for Sale';
        document.getElementById('mktEditId').value = '';
        document.getElementById('mktInputName').value = '';
        document.getElementById('mktInputSet').value = '';
        document.getElementById('mktInputGame').value = 'mtg';
        document.getElementById('mktInputStatus').value = 'listed';
        document.getElementById('mktInputCond').value = 'NM';
        document.getElementById('mktInputLang').value = 'EN';
        document.getElementById('mktInputQty').value = 1;
        document.getElementById('mktInputPrice').value = '';
        document.getElementById('mktInputTrend').value = '';
        document.getElementById('mktInputCost').value = '0.00';
        document.getElementById('mktInputNotes').value = '';
      }
      document.getElementById('marketListingModal').classList.remove('hidden');
    }

    function saveMarketListingFromModal() {
      const editId = document.getElementById('mktEditId').value;
      const name = (document.getElementById('mktInputName').value || '').trim();
      const askingPrice = parseFloat(document.getElementById('mktInputPrice').value);
      if (!name || isNaN(askingPrice)) {
        alert('Please enter the Card Name and Asking Price (€).');
        return;
      }

      const payload = {
        id: editId || `mkt-${Date.now()}`,
        name,
        setLabel: (document.getElementById('mktInputSet').value || '').trim(),
        game: document.getElementById('mktInputGame').value,
        status: document.getElementById('mktInputStatus').value,
        condition: document.getElementById('mktInputCond').value,
        language: document.getElementById('mktInputLang').value,
        qty: Math.max(1, parseInt(document.getElementById('mktInputQty').value, 10) || 1),
        askingPrice,
        trendPrice: parseFloat(document.getElementById('mktInputTrend').value) || 0,
        buyCost: parseFloat(document.getElementById('mktInputCost').value) || 0,
        notes: (document.getElementById('mktInputNotes').value || '').trim(),
        updatedAt: Date.now()
      };

      if (editId) {
        const idx = marketListings.findIndex(m => m.id === editId);
        if (idx !== -1) marketListings[idx] = payload;
      } else {
        marketListings.unshift(payload);
      }

      saveState();
      document.getElementById('marketListingModal').classList.add('hidden');
      renderMarketSalesLedger();
    }

    function copyActiveMarketListings() {
      const active = marketListings.filter(m => m.status === 'listed');
      if (!active.length) {
        alert('No active "For Sale" listings to copy.');
        return;
      }
      const lines = active.map(m =>
        `• [${GAMES[m.game]?.short || ''}] ${m.qty}x ${m.name} (${m.setLabel || 'Single'}) [${m.condition}/${m.language}] — €${Number(m.askingPrice || 0).toFixed(2)}${m.notes ? ` (${m.notes})` : ''}`
      );
      const text = `🔥 BurningMana Dex — Cards For Sale:\n\n${lines.join('\n')}`;
      navigator.clipboard.writeText(text).then(() => {
        alert(`Copied ${active.length} active listings to clipboard!`);
      }).catch(() => {
        prompt('Copy your active listings:', text);
      });
    }

    async function loadMarketMoversFeed() {
      const cat = document.getElementById('marketFeedCategory').value;
      const grid = document.getElementById('marketMoversGrid');
      const iconEl = document.getElementById('marketMoverGameIcon');
      const meta = GAMES.mtg;
      iconEl.className = `ws-icon ${meta.badgeCls}`;
      iconEl.textContent = meta.short;

      grid.innerHTML = `<div class="mono" style="grid-column:1/-1; text-align:center; padding:34px; font-size:12px; color:var(--neon);">Fetching live ${meta.name} market highlights...</div>`;

      try {
        let items = [];
        const q = cat === 'chase' ? 'eur>=25 -is:digital' : cat === 'staples' ? 'f:commander eur>=5 -is:digital' : 'year>=2025 eur>=2 -is:digital';
        const res = await fetch(`https://api.scryfall.com/cards/search?q=${encodeURIComponent(q)}&order=eur&dir=desc`);
        if (res.ok) {
          const data = await res.json();
          items = (data.data || []).slice(0, 12).map(c => ({
            game: 'mtg',
            apiSource: 'scryfall',
            apiId: c.id,
            language: 'EN',
            name: c.name,
            setName: c.set_name,
            setCode: c.set.toUpperCase(),
            number: c.collector_number,
            rarity: c.rarity ? (c.rarity.charAt(0).toUpperCase() + c.rarity.slice(1)) : 'Rare',
            finish: 'Non-Foil',
            priceEur: parseFloat(c.prices?.eur || c.prices?.eur_foil || 0),
            image: c.image_uris?.normal || c.card_faces?.[0]?.image_uris?.normal || makeFallbackCardArt('mtg', c.name, c.set.toUpperCase(), c.collector_number, c.rarity)
          }));
        }

        marketFeedItems = items;
        if (!items.length) {
          grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:30px; font-size:12px; color:var(--text-dim);">No live market highlights returned right now.</div>`;
          return;
        }

        grid.innerHTML = items.map((item, idx) => {
          const fallbackImg = makeFallbackCardArt(item.game, item.name, item.setCode, item.number, item.rarity);
          return `
            <div class="api-item">
              <div>
                <div class="api-item-art-wrap">
                  <img src="${item.image}" loading="lazy" onerror="handleSmartCardImgError(this, '${fallbackImg}')" />
                  <div class="api-hover-overlay">
                    <button type="button" class="api-hover-btn col" data-mkt-import="${idx}" data-mkt-dest="collection">+ Collection</button>
                    <button type="button" class="api-hover-btn wish" data-mkt-import="${idx}" data-mkt-dest="wishlist">★ Wish List</button>
                  </div>
                </div>
                <div style="font-size:11.5px; font-weight:700; margin-top:7px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${item.name}">${item.name}</div>
                <div style="font-size:10px; color:var(--text-muted);">${item.setCode} #${item.number}</div>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; padding-top:4px; border-top:1px solid rgba(39,39,50,0.6);">
                <span class="mono" style="font-size:11.5px; color:var(--neon); font-weight:800;">€${Number(item.priceEur || 0).toFixed(2)}</span>
                <span style="font-size:9.5px; color:var(--text-dim);">${item.rarity}</span>
              </div>
            </div>
          `;
        }).join('');
      } catch (err) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:30px; font-size:12px; color:var(--danger);">Market feed temporarily unavailable.</div>`;
      }
    }

    // ==================== ADD MODAL (LIVE API + PHOTO SCAN + MANUAL ENTRY) ====================
    function setAddModalMode(mode) {
      document.getElementById('tabAddApi').classList.toggle('active', mode === 'api');
      document.getElementById('tabAddPhoto').classList.toggle('active', mode === 'photo');
      document.getElementById('tabAddManual').classList.toggle('active', mode === 'manual');

      document.getElementById('apiSearchRow').classList.toggle('hidden', mode !== 'api');
      document.getElementById('apiRefineSubbar').classList.toggle('hidden', mode !== 'api');
      document.getElementById('apiSearchResults').classList.toggle('hidden', mode !== 'api');
      document.getElementById('photoSearchPanel').classList.toggle('hidden', mode !== 'photo');
      document.getElementById('manualCardForm').classList.toggle('hidden', mode !== 'manual');
    }

    function openAddModal(preselectGame = activeGame, destination = 'collection') {
      addModalDestination = destination;
      const g = 'mtg';
      document.getElementById('apiGameSelect').value = g;
      document.getElementById('photoGameSelect').value = g;

      const activeListObj = wishlists.find(l => l.id === activeWishListId);
      const destLabel = destination === 'wishlist'
        ? `★ ${activeWishListId === 'all' ? wishlists[0].name : (activeListObj?.name || 'Wish List')}`
        : `${GAMES[g].name} Collection`;
      document.getElementById('addModalTitle').textContent = `Add Card to ${destLabel}`;
      document.getElementById('addModalSub').textContent = destination === 'wishlist'
        ? 'Search by card name, load an entire set, or scan a photo to add cards to your Wish List'
        : 'Search by card name, load an entire set, and pick the exact Foil or Non-Foil printing';

      populateGameFilterDropdowns(g);
      populateSetDatalistForGame(g);
      setAddModalMode('api');
      document.getElementById('liveSearchModal').classList.remove('hidden');
      document.getElementById('apiSearchInput').focus();
    }

    const SETS_BY_GAME = {
      mtg: [
        { code: 'FDN', name: 'Foundations' },
        { code: 'DSK', name: 'Duskmourn: House of Horror' },
        { code: 'BLB', name: 'Bloomburrow' },
        { code: 'MH3', name: 'Modern Horizons 3' },
        { code: 'OTJ', name: 'Outlaws of Thunder Junction' },
        { code: 'MKM', name: 'Murders at Karlov Manor' },
        { code: 'LCI', name: 'The Lost Caverns of Ixalan' },
        { code: 'WOE', name: 'Wilds of Eldraine' },
        { code: 'LTR', name: 'The Lord of the Rings: Tales of Middle-earth' },
        { code: 'CMM', name: 'Commander Masters' },
        { code: 'MOM', name: 'March of the Machine' },
        { code: 'ONE', name: 'Phyrexia: All Will Be One' },
        { code: 'BRO', name: 'The Brothers War' },
        { code: 'DMU', name: 'Dominaria United' },
        { code: '2X2', name: 'Double Masters 2022' },
        { code: 'NEO', name: 'Kamigawa: Neon Dynasty' },
        { code: 'MH2', name: 'Modern Horizons 2' },
        { code: 'CMR', name: 'Commander Legends' },
        { code: '2XM', name: 'Double Masters' },
        { code: 'IKO', name: 'Ikoria: Lair of Behemoths' },
        { code: 'ELD', name: 'Throne of Eldraine' },
        { code: 'WAR', name: 'War of the Spark' },
        { code: 'UMA', name: 'Ultimate Masters' },
        { code: 'DOM', name: 'Dominaria' },
        { code: 'KLD', name: 'Kaladesh' },
        { code: 'KTK', name: 'Khans of Tarkir' },
        { code: 'RTR', name: 'Return to Ravnica' },
        { code: 'ISD', name: 'Innistrad' },
        { code: 'NPH', name: 'New Phyrexia' },
        { code: 'WWK', name: 'Worldwake' },
        { code: 'ZEN', name: 'Zendikar' },
        { code: 'LRW', name: 'Lorwyn' },
        { code: 'TSP', name: 'Time Spiral' },
        { code: 'RAV', name: 'Ravnica: City of Guilds' },
        { code: 'MRD', name: 'Mirrodin' },
        { code: 'ONS', name: 'Onslaught' },
        { code: 'ODY', name: 'Odyssey' },
        { code: 'INV', name: 'Invasion' },
        { code: 'MMQ', name: 'Mercadian Masques' },
        { code: 'USG', name: 'Urzas Saga' },
        { code: 'TMP', name: 'Tempest' },
        { code: 'MIR', name: 'Mirage' },
        { code: 'ALL', name: 'Alliances' },
        { code: 'ICE', name: 'Ice Age' },
        { code: 'LEG', name: 'Legends' },
        { code: 'ATQ', name: 'Antiquities' },
        { code: 'ARN', name: 'Arabian Nights' },
        { code: 'LEA', name: 'Limited Edition Alpha' }
      ]
    };

    const _dynamicSetCache = { mtg: null };

    async function ensureLiveSetsLoaded(game) {
      if (_dynamicSetCache[game]) return _dynamicSetCache[game];
      try {
        if (game === 'mtg') {
          const res = await fetch('https://api.scryfall.com/sets');
          if (res.ok) {
            const d = await res.json();
            const parsed = (d.data || [])
              .filter(s => !['token', 'memorabilia', 'minigame'].includes(s.set_type))
              .map(s => ({ code: s.code.toUpperCase(), name: s.name }));
            if (parsed.length) _dynamicSetCache.mtg = parsed;
          }
        }
      } catch (e) {}
      return _dynamicSetCache[game] || SETS_BY_GAME[game] || [];
    }

    async function populateSetDatalistForGame(game) {
      const dl = document.getElementById('apiSetDatalist');
      if (!dl) return;
      const staticList = SETS_BY_GAME[game] || [];
      dl.innerHTML = staticList.map(s => `<option value="${s.name} (${s.code})"></option>`).join('');
      const fullList = await ensureLiveSetsLoaded(game);
      if (fullList.length) {
        dl.innerHTML = fullList.map(s => `<option value="${s.name} (${s.code})"></option>`).join('');
      }
    }

    function extractSetQueryInfo(rawSetInput, game) {
      const raw = (rawSetInput || '').trim();
      if (!raw) return { code: '', nameOnly: '' };
      const parenMatch = raw.match(/\(([a-zA-Z0-9_-]{2,12})\)\s*$/);
      if (parenMatch) {
        return { code: parenMatch[1].toUpperCase(), nameOnly: raw.replace(/\([a-zA-Z0-9_-]{2,12}\)\s*$/, '').trim() };
      }
      const list = _dynamicSetCache[game] || SETS_BY_GAME[game] || [];
      const exactCode = list.find(s => s.code.toLowerCase() === raw.toLowerCase());
      if (exactCode) return { code: exactCode.code, nameOnly: exactCode.name };
      const exactName = list.find(s => s.name.toLowerCase() === raw.toLowerCase());
      if (exactName) return { code: exactName.code, nameOnly: exactName.name };
      if (/^[a-zA-Z0-9]{2,6}$/.test(raw)) return { code: raw.toUpperCase(), nameOnly: raw };
      return { code: '', nameOnly: raw };
    }

    const SCRYFALL_LANG_MAP = { EN: 'en', PT: 'pt', JP: 'ja', ZH: 'zhs', KO: 'ko', ES: 'es', FR: 'fr', DE: 'de', IT: 'it' };

    function renderFilteredApiResults() {
      const rawItems = window._rawApiSearchResults || [];
      const game = 'mtg';
      const apiVarFilter = document.getElementById('apiVariantFilter')?.value || 'all';
      const eraFilter = document.getElementById('apiEraFilter')?.value || 'all';
      const sortMode = document.getElementById('apiSortSelect')?.value || 'set_asc';
      const resultsEl = document.getElementById('apiSearchResults');
      const countBadge = document.getElementById('apiResultCountBadge');

      let items = rawItems.filter(it => {
        if (apiQuickFinishFilter === 'foil' && !it.isFoilVersion) return false;
        if (apiQuickFinishFilter === 'normal' && it.isFoilVersion) return false;
        if (!cardMatchesGameVariant(it, game, apiVarFilter)) return false;
        if (!matchesEraFilter(it.releaseDate, eraFilter)) return false;
        return true;
      });

      if (sortMode === 'set_asc') {
        items.sort((a, b) => (a.setCode || '').localeCompare(b.setCode || '') || parseCollectorNumeric(a.number) - parseCollectorNumeric(b.number) || (a.isFoilVersion ? 1 : 0) - (b.isFoilVersion ? 1 : 0));
      } else if (sortMode === 'price_desc') {
        items.sort((a, b) => (b.priceEur || 0) - (a.priceEur || 0));
      } else if (sortMode === 'price_asc') {
        items.sort((a, b) => (a.priceEur || 0) - (b.priceEur || 0));
      } else if (sortMode === 'date_asc') {
        items.sort((a, b) => (a.releaseDate || '9999').localeCompare(b.releaseDate || '9999') || parseCollectorNumeric(a.number) - parseCollectorNumeric(b.number));
      } else if (sortMode === 'date_desc') {
        items.sort((a, b) => (b.releaseDate || '0000').localeCompare(a.releaseDate || '0000') || parseCollectorNumeric(a.number) - parseCollectorNumeric(b.number));
      } else if (sortMode === 'name_asc') {
        items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      }

      window._lastApiResults = items;
      if (countBadge) countBadge.textContent = `${items.length} ${items.length === 1 ? 'printing' : 'printings'}`;

      if (!items.length) {
        resultsEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:36px 14px; font-size:12px; color:var(--text-muted);">No printings match your current filter. Try switching <strong>All / Normal / ✦ Foil</strong> or clearing the filter.</div>`;
        return;
      }

      resultsEl.innerHTML = items.map((item, idx) => {
        const langObj = getLanguageFlagObj(item.language || 'EN');
        return `
          <div class="api-item">
            <div>
              <div class="api-item-art-wrap ${item.isFoilVersion ? 'foil-shimmer' : ''}">
                <img src="${item.image}" loading="lazy" onerror="handleSmartCardImgError(this, '${makeFallbackCardArt(item.game, item.name, item.setCode, item.number, item.rarity)}')" />
                <span class="lang-flag-pill" title="Language: ${langObj.label}">${langObj.svg}</span>
                ${item.isFoilVersion ? `<span class="qty-badge" style="color:var(--neon); border-color:var(--neon-border); font-size:9.5px;">✦ Foil</span>` : ''}
                <div class="api-hover-overlay">
                  <button type="button" class="api-hover-btn col" data-import-idx="${idx}" data-import-dest="collection">+ Collection</button>
                  <button type="button" class="api-hover-btn wish" data-import-idx="${idx}" data-import-dest="wishlist">★ Wish List</button>
                </div>
              </div>
              <div style="font-size:11.5px; font-weight:700; margin-top:7px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${item.name}">${item.name}</div>
              <div style="font-size:10px; color:var(--text-muted); margin-top:2px;">${item.setCode} #${item.number} • ${item.finish || 'Non-Foil'}</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; padding-top:4px; border-top:1px solid rgba(39,39,50,0.6);">
              <span class="mono" style="font-size:11.5px; color:var(--neon); font-weight:800;">${item.priceEur > 0 ? '€' + item.priceEur.toFixed(2) : 'No €'}</span>
              <span style="font-size:9.5px; color:var(--text-dim);">${item.rarity}</span>
            </div>
          </div>
        `;
      }).join('');
    }

    async function executeLiveApiSearch() {
      const selectedLang = document.getElementById('apiLangSelect').value || 'all';
      const query = document.getElementById('apiSearchInput').value.trim();
      const setRaw = (document.getElementById('apiSetInput')?.value || '').trim();
      const apiVarFilter = document.getElementById('apiVariantFilter')?.value || 'all';
      const eraFilter = document.getElementById('apiEraFilter')?.value || 'all';
      const resultsEl = document.getElementById('apiSearchResults');
      const countBadge = document.getElementById('apiResultCountBadge');

      if (!query && !setRaw && apiVarFilter === 'all' && eraFilter === 'all') {
        if (countBadge) countBadge.textContent = 'Enter search';
        resultsEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:36px 14px; font-size:12px; color:var(--text-muted);">Type a <strong>Card Name</strong> or select a <strong>Set</strong> to view the full card list.</div>`;
        return;
      }

      resultsEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:48px 14px; font-size:12px; color:var(--neon);" class="mono">Searching Scryfall live printings...</div>`;
      if (countBadge) countBadge.textContent = 'Loading...';

      try {
        const rawItems = await fetchScryfallPrintings({ query, setRaw, selectedLang, eraFilter, apiVarFilter });
        window._rawApiSearchResults = rawItems;
        renderFilteredApiResults();
      } catch (err) {
        window._rawApiSearchResults = [];
        if (countBadge) countBadge.textContent = '0 results';
        resultsEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:44px 14px; font-size:12px; color:var(--text-muted);">No cards found on Scryfall. Try another spelling, select a Set from the list, or switch to <strong>Manual Entry</strong>!</div>`;
      }
    }

    function importApiItem(idx, overrideDest = null) {
      const item = (window._lastApiResults || [])[idx];
      if (!item) return;
      const dest = overrideDest || addModalDestination;
      addCardItemSilent(item, dest);

      document.getElementById('liveSearchModal').classList.add('hidden');
      if (dest === 'wishlist') {
        switchTab('wishlist');
      } else {
        renderGameHubs();
        renderCollection();
      }
    }

    // ==================== PHOTO / CAMERA OCR SCANNER ====================
    let tesseractPromise = null;
    function loadTesseractOCR() {
      if (window.Tesseract) return Promise.resolve(window.Tesseract);
      if (tesseractPromise) return tesseractPromise;
      tesseractPromise = new Promise((resolve, reject) => {
        const sc = document.createElement('script');
        sc.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
        sc.onload = () => resolve(window.Tesseract);
        sc.onerror = () => reject(new Error('OCR library unavailable'));
        document.head.appendChild(sc);
      });
      return tesseractPromise;
    }

    async function handlePhotoScanUpload(file) {
      if (!file) return;
      const preview = document.getElementById('photoScanPreview');
      const status = document.getElementById('photoScanStatus');
      const refineRow = document.getElementById('photoManualRefineRow');
      const detectedInp = document.getElementById('photoDetectedQuery');

      const reader = new FileReader();
      reader.onload = (ev) => {
        preview.src = ev.target.result;
        preview.classList.remove('hidden');
      };
      reader.readAsDataURL(file);

      refineRow.classList.remove('hidden');
      status.textContent = 'Scanning card text & collector number...';

      try {
        const Tesseract = await loadTesseractOCR();
        const { data: { text } } = await Tesseract.recognize(file, 'eng');
        const lines = (text || '')
          .split('\n')
          .map(l => l.replace(/[^a-zA-Z0-9\s,'-]/g, '').trim())
          .filter(l => l.length >= 3);
        const bestGuess = lines[0] || '';
        detectedInp.value = bestGuess;
        status.textContent = bestGuess
          ? `Detected: "${bestGuess}" — verify or click Search Live API`
          : 'Could not read text clearly. Type the card name below and click Search Live API.';
      } catch (e) {
        status.textContent = 'Type the card name or set number from your photo below:';
      }
    }

    function saveManualCard(dest = 'collection') {
      const game = 'mtg';
      const name = document.getElementById('manName').value.trim();
      const setName = document.getElementById('manSetName').value.trim() || 'Custom / Promo Set';
      const setCode = (document.getElementById('manSetCode').value.trim() || GAMES[game].short).toUpperCase();
      const number = document.getElementById('manNumber').value.trim() || '1';
      const rarity = document.getElementById('manRarity').value.trim() || 'Rare';
      const finish = document.getElementById('manFinish').value;
      const language = document.getElementById('manLanguage').value || 'EN';
      const condition = document.getElementById('manCondition').value;
      const priceEur = parseFloat(document.getElementById('manPriceEur').value) || 0;
      const notes = document.getElementById('manNotes').value.trim();
      const rawUrl = document.getElementById('manImageUrl').value.trim();

      if (!name) { alert('Please enter the Card Name.'); return; }
      const finalImg = uploadedManualDataUrl || rawUrl || makeFallbackCardArt(game, name, setCode, number, rarity);

      if (dest === 'wishlist') {
        ensureWishListsIntegrity();
        const destListId = activeWishListId !== 'all' ? activeWishListId : wishlists[0].id;
        wishlist.unshift({
          id: `w-${Date.now()}`, listId: destListId, game, language, name, setName, setCode, number, rarity, finish, priceEur, prevPriceEur: priceEur, image: finalImg
        });
        saveState();
        updateMarketDropBadge();
        document.getElementById('liveSearchModal').classList.add('hidden');
        switchTab('wishlist');
        return;
      }

      cards.unshift({
        id: `c-${Date.now()}`, game, apiSource: 'manual', apiId: '', name, setName, setCode, number, rarity, finish, language, condition,
        qty: 1, priceEur, notes, binderId: '', forTrade: false, featuredShowcase: false, image: finalImg
      });

      document.getElementById('manName').value = '';
      document.getElementById('manNumber').value = '';
      document.getElementById('manNotes').value = '';
      document.getElementById('manImageUrl').value = '';
      document.getElementById('manUploadStatus').textContent = '';
      uploadedManualDataUrl = '';

      saveState();
      document.getElementById('liveSearchModal').classList.add('hidden');
      renderGameHubs();
      renderCollection();
    }

    // ==================== CARD DETAIL MODAL (WITH TRADE & SHOWCASE TOGGLES) ====================
    function openCardDetailModal(cardId) {
      const card = cards.find(c => c.id === cardId);
      if (!card) return;
      const meta = GAMES[card.game] || GAMES.mtg;
      const finishList = GAME_FINISHES[card.game] || ['Non-Foil', 'Foil'];
      const selectedFinish = finishList.includes(card.finish) ? card.finish : finishList[0];
      const currentLangObj = getLanguageFlagObj(card.language || 'EN');
      const fallbackImg = makeFallbackCardArt(card.game, card.name, card.setCode, card.number, card.rarity);
      const rarityBadgeCls = getOfficialRarityBadgeClass(card.game, card.rarity);

      const gameBinders = binders.filter(b => b.game === card.game);
      const binderOptionsHTML = `<option value="">-- Unassigned (Loose in Vault) --</option>` +
        gameBinders.map(b => `<option value="${b.id}" ${card.binderId === b.id ? 'selected' : ''}>${b.name}</option>`).join('');

      const matchingDecks = decks.filter(d =>
        d.game === card.game &&
        (d.entries || []).some(e => (e.name || '').toLowerCase().trim() === (card.name || '').toLowerCase().trim())
      );

      document.getElementById('cardDetailContent').innerHTML = `
        <div class="detail-flex">
          <img src="${card.image}" class="detail-art" onerror="handleSmartCardImgError(this, '${fallbackImg}')" />
          <div class="detail-info">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <div>
                <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap; margin-bottom:4px;">
                  <span class="badge-game ${meta.badgeCls}">${meta.short}</span>
                  <span class="rarity-badge ${rarityBadgeCls}">${card.rarity || 'Rare'}</span>
                </div>
                <h2 style="font-size:20px; font-weight:800; margin-top:2px;">${card.name}</h2>
                <p style="font-size:12px; color:var(--text-muted);">${card.setName} (${card.setCode} #${card.number})</p>
              </div>
              <button class="btn-secondary" id="closeDetailBtn">✕</button>
            </div>

            <!-- Community Trade & Showcase Quick Toggles -->
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" id="toggleDetailForTradeBtn" class="btn-secondary ${card.forTrade ? 'active-filter' : ''}" style="flex:1; border-color:${card.forTrade ? '#fb923c' : 'var(--border)'}; color:${card.forTrade ? '#fb923c' : 'var(--text-main)'};">
                ${card.forTrade ? '⇄ Marked For Trade (Public)' : '⇄ Mark For Trade'}
              </button>
              <button type="button" id="toggleDetailShowcaseBtn" class="btn-secondary ${card.featuredShowcase ? 'active-filter' : ''}" style="flex:1; border-color:${card.featuredShowcase ? '#facc15' : 'var(--border)'}; color:${card.featuredShowcase ? '#facc15' : 'var(--text-main)'};">
                ${card.featuredShowcase ? '✨ Featured in Showcase' : '✨ Showcase Pull'}
              </button>
            </div>

            <div class="info-chip-grid">
              <div class="info-chip">
                <div class="info-chip-label">Cardmarket Value (EUR)</div>
                <div class="info-chip-val mono" style="color:var(--neon);">€${getCardUnitPrice(card).toFixed(2)}</div>
              </div>
              <div class="info-chip">
                <div class="info-chip-label">Owned Quantity</div>
                <div class="info-chip-val mono">${card.qty} ${card.qty === 1 ? 'copy' : 'copies'}</div>
              </div>
              ${card.typeLine ? `<div class="info-chip" style="grid-column:1/-1;"><div class="info-chip-label">Card Type &amp; Details</div><div class="info-chip-val" style="font-size:12px;">${card.typeLine}${card.artist ? ` • Art by ${card.artist}` : ''}</div></div>` : ''}
              ${matchingDecks.length ? `<div class="info-chip" style="grid-column:1/-1; border-color:rgba(192,132,252,0.4);"><div class="info-chip-label" style="color:var(--mtg);">Used in Decks</div><div class="info-chip-val" style="font-size:12px;">${matchingDecks.map(d => d.name).join(', ')}</div></div>` : ''}
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label>Finish / Version</label>
                <select id="detailFinishSel" class="select-dark">
                  ${finishList.map(f => `<option value="${f}" ${f === selectedFinish ? 'selected' : ''}>${f}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label>Condition &amp; Print Language</label>
                <div style="display:flex; gap:6px;">
                  <select id="detailCondSel" class="select-dark" style="width:74px;">
                    ${['MT', 'NM', 'EX', 'GD', 'LP', 'PL', 'PO'].map(c => `<option value="${c}" ${c === (card.condition || 'NM') ? 'selected' : ''}>${c}</option>`).join('')}
                  </select>
                  <div class="flag-select-wrap" id="detailLangWrap" style="flex:1;">
                    <input type="hidden" id="detailLangVal" value="${currentLangObj.code}" />
                    <button type="button" class="flag-select-trigger" id="detailLangTrigger">
                      <span style="display:inline-flex; align-items:center; gap:7px;" id="detailLangCurrentLabel">${currentLangObj.svg} <span>${currentLangObj.code} — ${currentLangObj.label}</span></span>
                      <span style="font-size:10px; color:var(--text-muted);">▼</span>
                    </button>
                    <div class="flag-select-menu hidden" id="detailLangMenu">
                      ${LANGUAGE_FLAGS.map(lf => `
                        <button type="button" class="flag-opt-btn ${lf.code === currentLangObj.code ? 'selected' : ''}" data-pick-lang="${lf.code}">
                          ${lf.svg} <span>${lf.code} — ${lf.label}</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label>Physical Binder Location</label>
                <select id="detailBinderSel" class="select-dark">
                  ${binderOptionsHTML}
                </select>
              </div>
              <div class="form-group">
                <label>Custom Price (€ EUR)</label>
                <input type="number" step="0.01" id="detailPriceInp" class="input-dark mono" value="${Number(card.priceEur || 0).toFixed(2)}" />
              </div>
            </div>

            <div class="form-group">
              <label>Personal Notes (Sleeves, Purchase Price, Grading, etc.)</label>
              <input type="text" id="detailNotesInp" class="input-dark" value="${(card.notes || '').replace(/"/g, '&quot;')}" placeholder="Add personal notes..." />
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding-top:8px; border-top:1px solid var(--border);">
              <div style="display:flex; align-items:center; gap:6px;">
                <button type="button" class="btn-secondary" id="qtyMinusBtn">−</button>
                <span class="mono" style="padding:0 8px; font-weight:800;">${card.qty}</span>
                <button type="button" class="btn-secondary" id="qtyPlusBtn">+</button>
                <button type="button" class="btn-secondary" id="deleteCardBtn" style="color:var(--danger); margin-left:6px;">Remove</button>
              </div>
              <button type="button" class="btn-neon" id="saveDetailBtn">Save Changes</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById('cardDetailModal').classList.remove('hidden');
      document.getElementById('closeDetailBtn').onclick = () => document.getElementById('cardDetailModal').classList.add('hidden');

      document.getElementById('toggleDetailForTradeBtn').onclick = () => {
        card.forTrade = !card.forTrade;
        saveState();
        openCardDetailModal(card.id);
        renderCollection();
      };

      document.getElementById('toggleDetailShowcaseBtn').onclick = () => {
        card.featuredShowcase = !card.featuredShowcase;
        saveState();
        openCardDetailModal(card.id);
      };

      const langTrigger = document.getElementById('detailLangTrigger');
      const langMenu = document.getElementById('detailLangMenu');
      langTrigger.onclick = (e) => {
        e.stopPropagation();
        langMenu.classList.toggle('hidden');
      };
      langMenu.querySelectorAll('[data-pick-lang]').forEach(optBtn => {
        optBtn.onclick = () => {
          const pickedCode = optBtn.dataset.pickLang;
          const pickedObj = getLanguageFlagObj(pickedCode);
          document.getElementById('detailLangVal').value = pickedCode;
          document.getElementById('detailLangCurrentLabel').innerHTML = `${pickedObj.svg} <span>${pickedObj.code} — ${pickedObj.label}</span>`;
          langMenu.querySelectorAll('.flag-opt-btn').forEach(b => b.classList.toggle('selected', b.dataset.pickLang === pickedCode));
          langMenu.classList.add('hidden');
        };
      });

      document.getElementById('qtyMinusBtn').onclick = () => { if (card.qty > 1) { card.qty--; saveState(); openCardDetailModal(card.id); renderGameHubs(); renderCollection(); } };
      document.getElementById('qtyPlusBtn').onclick = () => { card.qty++; saveState(); openCardDetailModal(card.id); renderGameHubs(); renderCollection(); };
      document.getElementById('deleteCardBtn').onclick = () => {
        cards = cards.filter(c => c.id !== card.id);
        binders.forEach(b => Object.keys(b.slots).forEach(k => { if (b.slots[k] === card.id) delete b.slots[k]; }));
        saveState();
        document.getElementById('cardDetailModal').classList.add('hidden');
        renderAll();
      };
      document.getElementById('saveDetailBtn').onclick = () => {
        const prevBinderId = card.binderId || '';
        const nextBinderId = document.getElementById('detailBinderSel').value || '';

        card.finish = document.getElementById('detailFinishSel').value;
        card.condition = document.getElementById('detailCondSel').value;
        card.language = document.getElementById('detailLangVal').value || 'EN';
        card.priceEur = parseFloat(document.getElementById('detailPriceInp').value) || 0;
        card.notes = document.getElementById('detailNotesInp').value.trim();
        card.binderId = nextBinderId;

        if (prevBinderId && prevBinderId !== nextBinderId) {
          const oldB = binders.find(b => b.id === prevBinderId);
          if (oldB && oldB.slots) {
            Object.keys(oldB.slots).forEach(k => { if (oldB.slots[k] === card.id) delete oldB.slots[k]; });
          }
        }
        if (nextBinderId && nextBinderId !== prevBinderId) {
          const newB = binders.find(b => b.id === nextBinderId);
          if (newB) {
            if (!newB.slots) newB.slots = {};
            const alreadyInSlot = Object.values(newB.slots).includes(card.id);
            if (!alreadyInSlot) {
              const perPage = newB.gridSize * newB.gridSize;
              let slotIdx = 0;
              while (newB.slots[slotIdx]) slotIdx++;
              const neededPages = Math.ceil((slotIdx + 1) / perPage);
              if (neededPages > newB.totalPages) {
                newB.totalPages = neededPages % 2 === 0 ? neededPages : neededPages + 1;
              }
              newB.slots[slotIdx] = card.id;
            }
          }
        }

        saveState();
        document.getElementById('cardDetailModal').classList.add('hidden');
        renderAll();
      };
    }

    async function refreshLivePrices() {
      const btn = document.getElementById('refreshPricesBtn');
      const orig = btn.textContent;
      btn.textContent = '↻ Syncing...';
      btn.disabled = true;

      for (const c of cards) {
        try {
          if (c.game === 'mtg') {
            const url = c.apiId && c.apiSource === 'scryfall'
              ? `https://api.scryfall.com/cards/${c.apiId}`
              : `https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(c.name)}`;
            const res = await fetch(url);
            if (res.ok) {
              const d = await res.json();
              const isFoil = isFoilFinish(c.finish);
              const eur = parseFloat(isFoil ? (d.prices?.eur_foil || d.prices?.eur) : (d.prices?.eur || d.prices?.eur_foil));
              if (!isNaN(eur) && eur > 0) c.priceEur = eur;
            }
          }
        } catch (e) {}
      }

      saveState();
      btn.textContent = orig;
      btn.disabled = false;
      document.getElementById('lastSyncText').textContent = `Synced at ${new Date().toLocaleTimeString()}`;
      renderAll();
    }

    async function checkWishListPriceDrops() {
      const btn = document.getElementById('checkWishDropsBtn');
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = '↻ Checking Prices...';
      btn.disabled = true;

      let dropsFound = 0;
      for (const w of wishlist) {
        const oldPrice = Number(w.priceEur || 0);
        try {
          if (w.game === 'mtg') {
            const url = w.apiId && w.apiSource === 'scryfall'
              ? `https://api.scryfall.com/cards/${w.apiId}`
              : `https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(w.name)}`;
            const res = await fetch(url);
            if (res.ok) {
              const d = await res.json();
              const isFoil = isFoilFinish(w.finish);
              const eur = parseFloat(isFoil ? (d.prices?.eur_foil || d.prices?.eur) : (d.prices?.eur || d.prices?.eur_foil));
              if (!isNaN(eur) && eur > 0) {
                if (oldPrice > eur) {
                  w.prevPriceEur = oldPrice;
                  dropsFound++;
                }
                w.priceEur = eur;
              }
            }
          }
        } catch (e) {}
      }

      saveState();
      btn.textContent = orig;
      btn.disabled = false;
      updateMarketDropBadge();
      renderMarketRadarSubView();
      if (activeTab === 'wishlist') renderWishListView();
      alert(dropsFound > 0
        ? `Price radar complete! Found ${dropsFound} Wish List price ${dropsFound === 1 ? 'drop' : 'drops'}.`
        : 'All Wish List prices are up to date (no new drops detected).');
    }

    function renderAll() {
      keepOnlyMtg();
      updateMarketDropBadge();
      updateCommunityMatchBadge();
      renderGameHubs();
      renderCollection();
      if (activeTab === 'binders') renderBinderView();
      if (activeTab === 'decks') renderDeckView();
      if (activeTab === 'wishlist') renderWishListView();
      if (activeTab === 'market') renderMarketView();
      if (activeTab === 'community') renderCommunityView();
    }

    // ==================== EVENT LISTENERS ====================
    document.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
    document.getElementById('addForCurrentGameBtn').addEventListener('click', () => openAddModal(activeGame, 'collection'));
    document.getElementById('openWishSearchBtn').addEventListener('click', () => openAddModal(wishFilterGame, 'wishlist'));
    document.getElementById('createWishListBtn').addEventListener('click', createNewWishList);
    document.getElementById('renameWishListBtn').addEventListener('click', renameCurrentWishList);
    document.getElementById('deleteWishListBtn').addEventListener('click', deleteCurrentWishList);

    document.getElementById('refreshPricesBtn').addEventListener('click', refreshLivePrices);
    document.getElementById('localSearch').addEventListener('input', renderCollection);
    document.getElementById('localVariantFilter').addEventListener('change', renderCollection);
    document.getElementById('localSortSelect').addEventListener('change', renderCollection);

    document.getElementById('toggleLooseOnlyBtn').addEventListener('click', () => {
      collectionLooseOnly = !collectionLooseOnly;
      renderCollection();
    });
    document.getElementById('toggleTradeOnlyBtn').addEventListener('click', () => {
      collectionTradeOnly = !collectionTradeOnly;
      renderCollection();
    });

    document.getElementById('clearLocalFiltersBtn').addEventListener('click', () => {
      document.getElementById('localSearch').value = '';
      document.getElementById('localVariantFilter').value = 'all';
      document.getElementById('localSortSelect').value = 'recent';
      collectionLooseOnly = false;
      collectionTradeOnly = false;
      renderCollection();
    });

    document.getElementById('toggleCollectionExpandBtn').addEventListener('click', () => {
      collectionExpanded = !collectionExpanded;
      renderCollection();
    });

    // Community Tab Events
    document.getElementById('refreshCommunityBtn').addEventListener('click', () => fetchCommunityProfiles());
    document.getElementById('publishCommunityNowBtn').addEventListener('click', () => pushCommunityProfileToSupabase(true));
    document.getElementById('commSearchInput').addEventListener('input', renderCommunityView);

    document.getElementById('commBioInput').addEventListener('change', (e) => {
      communitySettings.bio = e.target.value.trim();
      saveState();
      renderCommunityView();
    });
    document.getElementById('commTradeBinderSelect').addEventListener('change', (e) => {
      communitySettings.tradeBinderId = e.target.value;
      saveState();
      renderCommunityView();
    });
    document.getElementById('commShareWishlistsChk').addEventListener('change', (e) => {
      communitySettings.shareWishlists = e.target.checked;
      saveState();
      renderCommunityView();
    });
    document.getElementById('commShareMarketChk').addEventListener('change', (e) => {
      communitySettings.shareMarketListings = e.target.checked;
      saveState();
      renderCommunityView();
    });

    // Dedicated Search Tab Events
    document.getElementById('pageSearchRunBtn').addEventListener('click', executeStandalonePageSearch);
    document.getElementById('pageSearchQuery').addEventListener('keydown', e => { if (e.key === 'Enter') executeStandalonePageSearch(); });
    document.getElementById('pageSearchSet').addEventListener('change', executeStandalonePageSearch);
    document.getElementById('pageSearchSet').addEventListener('keydown', e => { if (e.key === 'Enter') executeStandalonePageSearch(); });
    document.getElementById('pageSearchLang').addEventListener('change', () => {
      const hasQuery = document.getElementById('pageSearchQuery').value.trim() || document.getElementById('pageSearchSet').value.trim();
      if (hasQuery) executeStandalonePageSearch();
    });
    document.getElementById('pageSearchEra').addEventListener('change', () => {
      if ((window._rawPageSearchResults || []).length) renderStandaloneSearchResults();
      else executeStandalonePageSearch();
    });
    document.getElementById('pageSearchVariant').addEventListener('change', () => {
      if ((window._rawPageSearchResults || []).length) renderStandaloneSearchResults();
      else executeStandalonePageSearch();
    });
    document.getElementById('pageSearchSort').addEventListener('change', () => {
      if ((window._rawPageSearchResults || []).length) renderStandaloneSearchResults();
    });
    document.querySelectorAll('[data-page-finish]').forEach(btn => {
      btn.addEventListener('click', () => {
        pageSearchFinishFilter = btn.dataset.pageFinish;
        document.querySelectorAll('[data-page-finish]').forEach(b => b.classList.toggle('active', b.dataset.pageFinish === pageSearchFinishFilter));
        if ((window._rawPageSearchResults || []).length) renderStandaloneSearchResults();
      });
    });
    document.getElementById('pageSearchClearBtn').addEventListener('click', () => {
      document.getElementById('pageSearchQuery').value = '';
      document.getElementById('pageSearchSet').value = '';
      document.getElementById('pageSearchLang').value = 'all';
      document.getElementById('pageSearchEra').value = 'all';
      document.getElementById('pageSearchVariant').value = 'all';
      document.getElementById('pageSearchSort').value = 'set_asc';
      pageSearchFinishFilter = 'all';
      document.querySelectorAll('[data-page-finish]').forEach(b => b.classList.toggle('active', b.dataset.pageFinish === 'all'));
      window._rawPageSearchResults = [];
      window._lastPageSearchResults = [];
      document.getElementById('pageSearchCountBadge').textContent = 'Ready';
      document.getElementById('pageSearchResults').innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:54px 16px; font-size:12px; color:var(--text-dim); background:var(--bg-input); border:1px solid var(--border); border-radius:14px;">Type a <strong>Card Name</strong> or select a <strong>Set</strong> above to explore printings and live Cardmarket EUR prices.</div>`;
    });

    // Wish List Tab Filters
    document.getElementById('wishLocalSearch').addEventListener('input', renderWishListView);
    document.getElementById('wishVariantFilter').addEventListener('change', renderWishListView);
    document.getElementById('clearWishFiltersBtn').addEventListener('click', () => {
      document.getElementById('wishLocalSearch').value = '';
      document.getElementById('wishVariantFilter').value = 'all';
      renderWishListView();
    });

    // Market Tab Events
    document.getElementById('mktTabRadarBtn').addEventListener('click', () => setMarketSubTab('radar'));
    document.getElementById('mktTabSalesBtn').addEventListener('click', () => setMarketSubTab('sales'));
    document.getElementById('checkWishDropsBtn').addEventListener('click', checkWishListPriceDrops);
    document.getElementById('refreshMarketFeedBtn').addEventListener('click', loadMarketMoversFeed);
    document.getElementById('marketFeedCategory').addEventListener('change', loadMarketMoversFeed);

    document.getElementById('btnOpenNewListingModal').addEventListener('click', () => openMarketListingModal(null));
    document.getElementById('btnOpenNewListingModal2').addEventListener('click', () => openMarketListingModal(null));
    document.getElementById('btnCopyMarketList').addEventListener('click', copyActiveMarketListings);
    document.getElementById('btnCopyMarketList2').addEventListener('click', copyActiveMarketListings);
    document.getElementById('btnSaveMarketListing').addEventListener('click', saveMarketListingFromModal);

    document.getElementById('mktVaultQuickPick').addEventListener('change', (e) => {
      const c = cards.find(x => x.id === e.target.value);
      if (!c) return;
      document.getElementById('mktInputName').value = c.name || '';
      document.getElementById('mktInputSet').value = `${c.setCode} #${c.number}`;
      document.getElementById('mktInputGame').value = c.game || 'mtg';
      document.getElementById('mktInputCond').value = c.condition || 'NM';
      document.getElementById('mktInputLang').value = c.language || 'EN';
      document.getElementById('mktInputPrice').value = Number(c.priceEur || 0).toFixed(2);
      document.getElementById('mktInputTrend').value = Number(c.priceEur || 0).toFixed(2);
      document.getElementById('mktInputNotes').value = c.finish || '';
    });

    ['salesSearchInput', 'salesFilterStatus', 'salesFilterCondition', 'salesSortSelect'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(id === 'salesSearchInput' ? 'input' : 'change', renderMarketSalesLedger);
    });

    // Deck Builder Events
    document.getElementById('deckModeMyBtn').addEventListener('click', () => {
      deckLibraryBrowseMode = 'my';
      renderDeckShelf();
      document.getElementById('deckModeMyBtn').classList.add('active');
      document.getElementById('deckModeSugBtn').classList.remove('active');
      document.getElementById('suggestedFilterBar').classList.add('hidden');
    });
    document.getElementById('deckModeSugBtn').addEventListener('click', () => {
      deckLibraryBrowseMode = 'suggested';
      renderDeckShelf();
      document.getElementById('deckModeSugBtn').classList.add('active');
      document.getElementById('deckModeMyBtn').classList.remove('active');
      document.getElementById('suggestedFilterBar').classList.remove('hidden');
    });

    document.getElementById('sugStyleFilter').addEventListener('change', renderDeckShelf);
    document.getElementById('shuffleSuggestedBtn').addEventListener('click', () => {
      suggestedShuffleSeed += 1;
      renderDeckShelf();
    });

    document.getElementById('openNewDeckBtn').addEventListener('click', () => {
      document.getElementById('newDeckGame').value = 'mtg';
      document.getElementById('newDeckName').value = '';
      document.getElementById('newDeckModal').classList.remove('hidden');
    });
    document.getElementById('confirmCreateDeckBtn').addEventListener('click', () => {
      const game = 'mtg';
      const name = document.getElementById('newDeckName').value.trim() || `${GAMES[game].short} Deck`;
      const [format, targetStr] = document.getElementById('newDeckFormat').value.split('|');
      const newDeck = {
        id: `deck-${Date.now()}`,
        game,
        name,
        format,
        targetCount: parseInt(targetStr, 10) || 100,
        notes: '',
        entries: []
      };
      decks.unshift(newDeck);
      saveState();
      document.getElementById('newDeckModal').classList.add('hidden');
      activeDeckId = newDeck.id;
      deckViewSubMode = 'editor';
      renderDeckView();
    });

    document.getElementById('backToDeckShelfBtn').addEventListener('click', () => {
      hideDeckCardHoverTooltip();
      document.getElementById('aiDeckCoachPanel').classList.add('hidden');
      deckViewSubMode = 'library';
      renderDeckView();
    });

    document.getElementById('runAiDeckCoachBtn').addEventListener('click', () => {
      const deck = decks.find(d => d.id === activeDeckId);
      if (deck) runAiDeckCoachEvaluation(deck);
    });
    document.getElementById('closeAiCoachBtn').addEventListener('click', () => {
      document.getElementById('aiDeckCoachPanel').classList.add('hidden');
    });

    document.getElementById('addBasicResourceDropdownBtn').addEventListener('click', () => {
      const deck = decks.find(d => d.id === activeDeckId);
      if (!deck) return;
      const basics = BASIC_RESOURCES[deck.game] || [];
      const bIdx = parseInt(document.getElementById('basicResourceSelect').value, 10);
      const qtyToAdd = Math.max(1, parseInt(document.getElementById('basicResourceQtyInput').value, 10) || 1);
      const bItem = basics[bIdx];
      if (!bItem) return;
      addCardEntryToDeck(deck, bItem, qtyToAdd);
    });

    document.getElementById('deckNotesInput').addEventListener('input', (e) => {
      const deck = decks.find(d => d.id === activeDeckId);
      if (deck) { deck.notes = e.target.value; saveState(); }
    });
    document.getElementById('deleteCurrentDeckBtn').addEventListener('click', () => {
      const deck = decks.find(d => d.id === activeDeckId);
      if (!deck || !confirm(`Delete "${deck.name}"?`)) return;
      decks = decks.filter(d => d.id !== deck.id);
      saveState();
      hideDeckCardHoverTooltip();
      deckViewSubMode = 'library';
      renderDeckView();
    });
    document.getElementById('addMissingToWishBtn').addEventListener('click', () => {
      const deck = decks.find(d => d.id === activeDeckId);
      if (!deck) return;
      ensureWishListsIntegrity();
      const destListId = activeWishListId !== 'all' ? activeWishListId : wishlists[0].id;
      let addedCount = 0;
      (deck.entries || []).forEach(e => {
        if (isUnlimitedBasicResource(deck.game, e.name)) return;
        const owned = getOwnedQtyForCardName(deck.game, e.name);
        if (owned < e.qty) {
          const exists = wishlist.some(w => w.listId === destListId && w.name.toLowerCase() === e.name.toLowerCase());
          if (!exists) {
            wishlist.unshift({
              id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              listId: destListId,
              game: deck.game,
              language: 'EN',
              name: e.name,
              setName: `${deck.name} Deck Need`,
              setCode: e.setCode || GAMES[deck.game].short,
              number: e.number || '1',
              rarity: 'Deck Target',
              finish: 'Non-Foil',
              priceEur: Number(e.priceEur || 0),
              prevPriceEur: Number(e.priceEur || 0),
              image: e.image || makeFallbackCardArt(deck.game, e.name, e.setCode, e.number, 'Deck Need')
            });
            addedCount++;
          }
        }
      });
      saveState();
      updateMarketDropBadge();
      const targetName = wishlists.find(l => l.id === destListId)?.name || 'Wish List';
      alert(addedCount > 0 ? `Sent ${addedCount} missing cards to "${targetName}"!` : 'All missing cards from this deck are already in your Wish List!');
    });

    document.getElementById('deckSrcColBtn').addEventListener('click', () => {
      deckAddSource = 'vault';
      const deck = decks.find(d => d.id === activeDeckId);
      if (deck) renderDeckEditor(deck);
    });
    document.getElementById('deckSrcApiBtn').addEventListener('click', () => {
      deckAddSource = 'api';
      const deck = decks.find(d => d.id === activeDeckId);
      if (deck) renderDeckEditor(deck);
      document.getElementById('deckPickerResults').innerHTML = `<div style="text-align:center; padding:26px 10px; font-size:12px; color:var(--text-dim);">Type a card name above and click <strong>Search</strong> to add any card to your deck.</div>`;
    });
    document.getElementById('deckSrcAiBtn').addEventListener('click', () => {
      deckAddSource = 'ai';
      const deck = decks.find(d => d.id === activeDeckId);
      if (deck) renderDeckEditor(deck);
    });
    document.getElementById('deckAiSendBtn').addEventListener('click', () => {
      runAiDeckBuilderBot(document.getElementById('deckAiPromptInput').value);
    });
    document.getElementById('deckAiPromptInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runAiDeckBuilderBot(document.getElementById('deckAiPromptInput').value);
    });
    document.querySelectorAll('[data-ai-prompt]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('deckAiPromptInput').value = btn.dataset.aiPrompt;
        runAiDeckBuilderBot(btn.dataset.aiPrompt);
      });
    });

    document.getElementById('deckAddSearchInput').addEventListener('input', () => {
      const deck = decks.find(d => d.id === activeDeckId);
      if (deck && deckAddSource === 'vault') renderDeckVaultPicker(deck);
    });
    document.getElementById('deckAddSearchInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const deck = decks.find(d => d.id === activeDeckId);
        if (deck && deckAddSource === 'api') searchDeckApiCards(deck);
      }
    });
    document.getElementById('deckAddSearchBtn').addEventListener('click', () => {
      const deck = decks.find(d => d.id === activeDeckId);
      if (!deck) return;
      if (deckAddSource === 'api') searchDeckApiCards(deck);
      else renderDeckVaultPicker(deck);
    });

    // Export / Import JSON Backup
    document.getElementById('exportBackupBtn').addEventListener('click', () => {
      const payload = { version: 3, exportedAt: new Date().toISOString(), cards, binders, wishlists, wishlist, decks, marketListings, communitySettings };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `burningmana-dex-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('importBackupFile').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!Array.isArray(parsed.cards)) throw new Error('Invalid backup file.');
          cards = parsed.cards;
          binders = Array.isArray(parsed.binders) ? parsed.binders : DEFAULT_BINDERS;
          wishlists = Array.isArray(parsed.wishlists) && parsed.wishlists.length ? parsed.wishlists : DEFAULT_WISHLISTS;
          wishlist = Array.isArray(parsed.wishlist) ? parsed.wishlist : [];
          decks = Array.isArray(parsed.decks) ? parsed.decks : [];
          marketListings = Array.isArray(parsed.marketListings) ? parsed.marketListings : [];
          if (parsed.communitySettings) communitySettings = { ...DEFAULT_COMMUNITY_SETTINGS, ...parsed.communitySettings };
          keepOnlyMtg();
          saveState();
          renderAll();
          alert(`Backup restored! Loaded ${cards.length} cards, ${binders.length} binders, ${decks.length} decks, ${marketListings.length} market listings & ${wishlist.length} wish list items.`);
        } catch (err) {
          alert('Could not read backup file. Please select a valid BurningMana Dex JSON backup.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('mode-grid').addEventListener('click', () => setLayoutMode('grid'));
    document.getElementById('mode-table').addEventListener('click', () => setLayoutMode('table'));

    // Add Modal Tabs, Clear, Finish Quick-Toggle & Photo Scanner
    document.querySelectorAll('[data-add-mode]').forEach(btn => btn.addEventListener('click', () => setAddModalMode(btn.dataset.addMode)));
    document.getElementById('executeApiSearchBtn').addEventListener('click', executeLiveApiSearch);
    document.getElementById('apiSearchInput').addEventListener('keydown', e => { if (e.key === 'Enter') executeLiveApiSearch(); });
    document.getElementById('apiSetInput')?.addEventListener('change', executeLiveApiSearch);
    document.getElementById('apiSetInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') executeLiveApiSearch(); });
    document.getElementById('apiLangSelect').addEventListener('change', () => {
      const hasQuery = document.getElementById('apiSearchInput').value.trim() || (document.getElementById('apiSetInput')?.value || '').trim();
      if (hasQuery) executeLiveApiSearch();
    });
    document.getElementById('apiEraFilter')?.addEventListener('change', () => {
      if ((window._rawApiSearchResults || []).length) renderFilteredApiResults();
      else executeLiveApiSearch();
    });
    document.getElementById('apiVariantFilter')?.addEventListener('change', () => {
      if ((window._rawApiSearchResults || []).length) renderFilteredApiResults();
      else executeLiveApiSearch();
    });
    document.getElementById('apiSortSelect')?.addEventListener('change', () => {
      if ((window._rawApiSearchResults || []).length) renderFilteredApiResults();
    });

    document.querySelectorAll('[data-api-finish]').forEach(btn => {
      btn.addEventListener('click', () => {
        apiQuickFinishFilter = btn.dataset.apiFinish;
        document.querySelectorAll('[data-api-finish]').forEach(b => b.classList.toggle('active', b.dataset.apiFinish === apiQuickFinishFilter));
        if ((window._rawApiSearchResults || []).length) renderFilteredApiResults();
      });
    });

    document.getElementById('clearApiSearchBtn')?.addEventListener('click', () => {
      document.getElementById('apiSearchInput').value = '';
      if (document.getElementById('apiSetInput')) document.getElementById('apiSetInput').value = '';
      document.getElementById('apiLangSelect').value = 'all';
      if (document.getElementById('apiEraFilter')) document.getElementById('apiEraFilter').value = 'all';
      if (document.getElementById('apiVariantFilter')) document.getElementById('apiVariantFilter').value = 'all';
      if (document.getElementById('apiSortSelect')) document.getElementById('apiSortSelect').value = 'set_asc';
      apiQuickFinishFilter = 'all';
      document.querySelectorAll('[data-api-finish]').forEach(b => b.classList.toggle('active', b.dataset.apiFinish === 'all'));
      window._rawApiSearchResults = [];
      window._lastApiResults = [];
      const countBadge = document.getElementById('apiResultCountBadge');
      if (countBadge) countBadge.textContent = 'Ready';
      document.getElementById('apiSearchResults').innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:44px 14px; font-size:12px; color:var(--text-dim);">Search by <strong>Card Name</strong>, select a <strong>Set</strong> for the complete list, or use the <strong>Normal / ✦ Foil</strong> toggle to find the exact version.</div>`;
    });

    document.getElementById('photoScanInput').addEventListener('change', (e) => handlePhotoScanUpload(e.target.files?.[0]));
    document.getElementById('runPhotoQueryBtn').addEventListener('click', () => {
      const q = document.getElementById('photoDetectedQuery').value.trim();
      const g = 'mtg';
      document.getElementById('apiGameSelect').value = g;
      document.getElementById('apiSearchInput').value = q;
      setAddModalMode('api');
      executeLiveApiSearch();
    });

    document.getElementById('saveManualCardBtn').addEventListener('click', () => saveManualCard('collection'));
    document.getElementById('saveManualWishBtn').addEventListener('click', () => saveManualCard('wishlist'));

    document.getElementById('manImageFile').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        uploadedManualDataUrl = ev.target.result;
        document.getElementById('manUploadStatus').textContent = `✓ Image attached: ${file.name}`;
      };
      reader.readAsDataURL(file);
    });

    // Binder Controls (Shelf + Cover Customization + Reader + Auto-Fill)
    document.getElementById('backToBinderShelfBtn').addEventListener('click', backToBinderShelf);
    document.getElementById('editCurrentBinderBtn').addEventListener('click', () => openBinderEditorModal(activeBinderId));
    document.getElementById('openAutoFillBinderBtn').addEventListener('click', openAutoFillBinderModal);
    document.getElementById('confirmAutoFillBinderBtn').addEventListener('click', executeAutoFillBinder);

    document.getElementById('prevSpreadBtn').addEventListener('click', () => { if (currentSpreadIndex > 0) { currentSpreadIndex--; pendingSwapSlot = null; renderBinderView(); } });
    document.getElementById('nextSpreadBtn').addEventListener('click', () => { currentSpreadIndex++; pendingSwapSlot = null; renderBinderView(); });
    document.getElementById('addSheetBtn').addEventListener('click', () => {
      const b = binders.find(x => x.id === activeBinderId);
      if (b) { b.totalPages += 2; saveState(); renderBinderView(); }
    });

    document.getElementById('openNewBinderBtn').addEventListener('click', () => openBinderEditorModal(null));
    document.querySelectorAll('[data-grid]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedNewGridSize = Number(btn.dataset.grid);
        document.querySelectorAll('[data-grid]').forEach(el => el.classList.toggle('selected', Number(el.dataset.grid) === selectedNewGridSize));
      });
    });

    document.querySelectorAll('[data-bcolor]').forEach(btn => {
      btn.addEventListener('click', () => setBinderColorSelection(btn.dataset.bcolor));
    });
    document.getElementById('binderCustomColorInput').addEventListener('input', (e) => {
      setBinderColorSelection(e.target.value);
    });
    document.getElementById('binderCoverUrlInput').addEventListener('input', (e) => {
      uploadedBinderCoverDataUrl = '';
      updateBinderCoverPreviewUI(e.target.value.trim());
    });
    document.getElementById('binderCoverFileInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const compressed = await compressBinderCoverImage(file);
      uploadedBinderCoverDataUrl = compressed;
      document.getElementById('binderCoverUrlInput').value = '';
      updateBinderCoverPreviewUI(compressed);
    });
    document.getElementById('clearBinderCoverBtn').addEventListener('click', () => {
      uploadedBinderCoverDataUrl = '';
      document.getElementById('binderCoverUrlInput').value = '';
      updateBinderCoverPreviewUI('');
    });

    document.getElementById('deleteBinderBtn').addEventListener('click', () => {
      if (!editingBinderId) return;
      const b = binders.find(x => x.id === editingBinderId);
      if (!b || !confirm(`Delete "${b.name}"? (Your cards remain safe in your Vault)`)) return;
      cards.forEach(c => { if (c.binderId === b.id) c.binderId = ''; });
      binders = binders.filter(x => x.id !== b.id);
      saveState();
      document.getElementById('newBinderModal').classList.add('hidden');
      backToBinderShelf();
      renderCollection();
    });

    document.getElementById('createBinderConfirmBtn').addEventListener('click', () => {
      const game = 'mtg';
      const sheets = Math.max(1, parseInt(document.getElementById('newBinderSheets').value, 10) || 2);
      const name = document.getElementById('newBinderName').value.trim() || `${GAMES[game].short} Custom Binder`;
      const subtitle = document.getElementById('newBinderSubtitle').value.trim();
      const rawUrl = document.getElementById('binderCoverUrlInput').value.trim();
      const coverImage = uploadedBinderCoverDataUrl || rawUrl || '';
      const color = selectedBinderColor || GAMES[game].color;

      if (editingBinderId) {
        const b = binders.find(x => x.id === editingBinderId);
        if (b) {
          b.game = game;
          b.name = name;
          b.subtitle = subtitle;
          b.color = color;
          b.coverImage = coverImage;
          b.gridSize = selectedNewGridSize;
          b.totalPages = sheets * 2;
        }
        saveState();
        document.getElementById('newBinderModal').classList.add('hidden');
        renderBinderView();
        renderCollection();
        return;
      }

      const newBinder = {
        id: `binder-${Date.now()}`,
        game,
        name,
        subtitle,
        color,
        coverImage,
        gridSize: selectedNewGridSize,
        totalPages: sheets * 2,
        slots: {}
      };
      binders.push(newBinder);
      saveState();
      document.getElementById('newBinderModal').classList.add('hidden');
      openSpecificBinder(newBinder.id);
    });

    document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => document.getElementById(btn.dataset.close).classList.add('hidden')));

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#detailLangWrap')) {
        document.getElementById('detailLangMenu')?.classList.add('hidden');
      }

      const openCommBtn = e.target.closest('[data-open-comm-profile]');
      if (openCommBtn) {
        openCommunityProfileModal(openCommBtn.dataset.openCommProfile);
        return;
      }

      const commWishBtn = e.target.closest('[data-comm-add-wish-idx]');
      if (commWishBtn) {
        const idx = Number(commWishBtn.dataset.commAddWishIdx);
        const profile = window._viewedCommunityProfile;
        const item = (profile?.trade_cards || [])[idx];
        if (item) {
          addCardItemSilent({
            game: 'mtg',
            name: item.name,
            setName: item.setName || 'Community Trade',
            setCode: item.setCode || 'MTG',
            number: item.number || '1',
            rarity: 'Trade Target',
            finish: item.finish || 'Non-Foil',
            language: item.language || 'EN',
            priceEur: Number(item.priceEur || 0),
            image: item.image || makeFallbackCardArt('mtg', item.name, item.setCode, item.number, 'Wish')
          }, 'wishlist');
          commWishBtn.textContent = '✓ Added!';
          commWishBtn.disabled = true;
          updateCommunityMatchBadge();
        }
        return;
      }

      const quickQtyBtn = e.target.closest('[data-quick-qty]');
      if (quickQtyBtn) {
        e.stopPropagation();
        const cid = quickQtyBtn.dataset.quickQty;
        const delta = Number(quickQtyBtn.dataset.delta);
        const c = cards.find(x => x.id === cid);
        if (c) {
          if (c.qty + delta <= 0) {
            if (confirm(`Remove "${c.name}" from your Vault?`)) {
              cards = cards.filter(x => x.id !== c.id);
              binders.forEach(b => Object.keys(b.slots).forEach(k => { if (b.slots[k] === c.id) delete b.slots[k]; }));
            }
          } else {
            c.qty += delta;
          }
          saveState();
          renderGameHubs();
          renderCollection();
        }
        return;
      }

      const selWishTab = e.target.closest('[data-select-wishlist]');
      if (selWishTab) {
        activeWishListId = selWishTab.dataset.selectWishlist;
        renderWishListView();
        return;
      }

      const pageImpBtn = e.target.closest('[data-page-import-idx]');
      if (pageImpBtn) {
        const idx = Number(pageImpBtn.dataset.pageImportIdx);
        const dest = pageImpBtn.dataset.pageImportDest || 'collection';
        const item = (window._lastPageSearchResults || [])[idx];
        if (item) {
          const targetWl = document.getElementById('pageSearchTargetWishList')?.value || null;
          addCardItemSilent(item, dest, targetWl);
          const origText = pageImpBtn.textContent;
          pageImpBtn.textContent = '✓ Saved!';
          pageImpBtn.disabled = true;
          setTimeout(() => {
            renderStandaloneSearchResults();
          }, 550);
          renderGameHubs();
        }
        return;
      }

      const openB = e.target.closest('[data-open-binder]');
      if (openB) { openSpecificBinder(openB.dataset.openBinder); return; }

      const editB = e.target.closest('[data-edit-binder]');
      if (editB) { e.stopPropagation(); openBinderEditorModal(editB.dataset.editBinder); return; }

      const swapB = e.target.closest('[data-swap-slot]');
      if (swapB) {
        e.stopPropagation();
        const sIdx = Number(swapB.dataset.swapSlot);
        pendingSwapSlot = (pendingSwapSlot === sIdx) ? null : sIdx;
        renderBinderView();
        return;
      }

      const mktSold = e.target.closest('[data-mkt-sold]');
      if (mktSold) {
        const it = marketListings.find(m => m.id === mktSold.dataset.mktSold);
        if (it) { it.status = 'sold'; saveState(); renderMarketSalesLedger(); }
        return;
      }
      const mktEdit = e.target.closest('[data-mkt-edit]');
      if (mktEdit) { openMarketListingModal(mktEdit.dataset.mktEdit); return; }
      const mktDel = e.target.closest('[data-mkt-del]');
      if (mktDel) {
        if (confirm('Delete this listing?')) {
          marketListings = marketListings.filter(m => m.id !== mktDel.dataset.mktDel);
          saveState();
          renderMarketSalesLedger();
        }
        return;
      }

      const cardEl = e.target.closest('[data-open-card]');
      if (cardEl) { openCardDetailModal(cardEl.dataset.openCard); return; }

      const impBtn = e.target.closest('[data-import-idx]');
      if (impBtn) { importApiItem(Number(impBtn.dataset.importIdx), impBtn.dataset.importDest || null); return; }

      const mktImp = e.target.closest('[data-mkt-import]');
      if (mktImp) {
        const item = marketFeedItems[Number(mktImp.dataset.mktImport)];
        if (item) {
          window._lastApiResults = [item];
          importApiItem(0, mktImp.dataset.mktDest);
        }
        return;
      }

      const openDeckBtn = e.target.closest('[data-open-deck]');
      if (openDeckBtn) {
        activeDeckId = openDeckBtn.dataset.openDeck;
        deckViewSubMode = 'editor';
        renderDeckView();
        return;
      }

      const cloneSugBtn = e.target.closest('[data-clone-sug]');
      if (cloneSugBtn) {
        const tpl = SUGGESTED_DECK_TEMPLATES.find(t => t.id === cloneSugBtn.dataset.cloneSug);
        if (tpl) {
          const cloned = {
            id: `deck-${Date.now()}`,
            game: tpl.game,
            name: tpl.name,
            format: tpl.format,
            targetCount: tpl.targetCount,
            notes: tpl.notes,
            entries: tpl.entries.map(x => ({ ...x }))
          };
          decks.unshift(cloned);
          saveState();
          deckLibraryBrowseMode = 'my';
          activeDeckId = cloned.id;
          deckViewSubMode = 'editor';
          renderDeckView();
        }
        return;
      }

      const deckQtyBtn = e.target.closest('[data-deck-qty]');
      if (deckQtyBtn) {
        const deck = decks.find(d => d.id === activeDeckId);
        const idx = Number(deckQtyBtn.dataset.deckQty);
        const delta = Number(deckQtyBtn.dataset.delta);
        if (deck && deck.entries[idx]) {
          deck.entries[idx].qty += delta;
          if (deck.entries[idx].qty <= 0) deck.entries.splice(idx, 1);
          saveState();
          renderDeckEditor(deck);
          if (activeTab === 'collection') renderCollection();
        }
        return;
      }

      const addVaultBtn = e.target.closest('[data-add-vault-card]');
      if (addVaultBtn) {
        const deck = decks.find(d => d.id === activeDeckId);
        const c = cards.find(x => x.id === addVaultBtn.dataset.addVaultCard);
        if (deck && c) {
          addCardEntryToDeck(deck, { name: c.name, setCode: c.setCode, number: c.number, cmc: c.cmc || 2, priceEur: c.priceEur || 0, image: c.image });
        }
        return;
      }

      const addDeckApiBtn = e.target.closest('[data-add-deckapi-idx]');
      if (addDeckApiBtn) {
        const deck = decks.find(d => d.id === activeDeckId);
        const item = (window._deckApiCandidates || [])[Number(addDeckApiBtn.dataset.addDeckapiIdx)];
        if (deck && item) {
          addCardEntryToDeck(deck, item);
        }
        return;
      }

      const addAiBotBtn = e.target.closest('[data-add-aibot-idx]');
      if (addAiBotBtn) {
        const deck = decks.find(d => d.id === activeDeckId);
        const item = (window._aiBotSuggestions || [])[Number(addAiBotBtn.dataset.addAibotIdx)];
        if (deck && item) {
          addCardEntryToDeck(deck, item);
        }
        return;
      }

      const delWishBtn = e.target.closest('[data-del-wish]');
      if (delWishBtn) {
        wishlist = wishlist.filter(w => w.id !== delWishBtn.dataset.delWish);
        saveState();
        updateMarketDropBadge();
        renderWishListView();
        return;
      }

      const acqWishBtn = e.target.closest('[data-acquire-wish]');
      if (acqWishBtn) {
        acquireWishItem(acqWishBtn.dataset.acquireWish);
        return;
      }

      const clearSlot = e.target.closest('[data-clear-slot]');
      if (clearSlot) {
        e.stopPropagation();
        const sIdx = Number(clearSlot.dataset.clearSlot);
        const b = binders.find(x => x.id === activeBinderId);
        if (b && b.slots[sIdx]) {
          const removedCardId = b.slots[sIdx];
          delete b.slots[sIdx];
          const c = cards.find(x => x.id === removedCardId);
          if (c && c.binderId === b.id) c.binderId = '';
          if (pendingSwapSlot === sIdx) pendingSwapSlot = null;
          saveState();
          renderBinderView();
          renderCollection();
        }
        return;
      }

      const slotClick = e.target.closest('[data-slot-click]');
      if (slotClick) {
        const sIdx = Number(slotClick.dataset.slotClick);
        const b = binders.find(x => x.id === activeBinderId);
        if (!b) return;
        if (pendingSwapSlot !== null) {
          if (pendingSwapSlot !== sIdx) {
            const temp = b.slots[pendingSwapSlot];
            b.slots[pendingSwapSlot] = b.slots[sIdx];
            b.slots[sIdx] = temp;
            if (!b.slots[pendingSwapSlot]) delete b.slots[pendingSwapSlot];
            if (!b.slots[sIdx]) delete b.slots[sIdx];
            saveState();
          }
          pendingSwapSlot = null;
          renderBinderView();
          return;
        }
        if (b.slots[sIdx]) openCardDetailModal(b.slots[sIdx]);
        return;
      }

      const fillSlot = e.target.closest('[data-fill-slot]');
      if (fillSlot) {
        const sIdx = Number(fillSlot.dataset.fillSlot);
        const b = binders.find(x => x.id === activeBinderId);
        if (b && pendingSwapSlot !== null) {
          const movingCardId = b.slots[pendingSwapSlot];
          if (movingCardId) {
            b.slots[sIdx] = movingCardId;
            delete b.slots[pendingSwapSlot];
            saveState();
          }
          pendingSwapSlot = null;
          renderBinderView();
          return;
        }
        openPocketPicker(sIdx);
        return;
      }

      const pickCard = e.target.closest('[data-pick-card]');
      if (pickCard && pendingPocketSlot !== null) {
        const b = binders.find(x => x.id === activeBinderId);
        const pickedCardId = pickCard.dataset.pickCard;
        if (b) {
          b.slots[pendingPocketSlot] = pickedCardId;
          const c = cards.find(x => x.id === pickedCardId);
          if (c) c.binderId = b.id;
          saveState();
          renderBinderView();
          renderCollection();
        }
        document.getElementById('pocketPickerModal').classList.add('hidden');
        pendingPocketSlot = null;
        return;
      }

      const jump = e.target.closest('[data-jump-spread]');
      if (jump) { currentSpreadIndex = Number(jump.dataset.jumpSpread); pendingSwapSlot = null; renderBinderView(); }
    });

    document.addEventListener('keydown', (e) => {
      if (activeTab !== 'binders' || binderViewSubMode !== 'reader' || ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      const b = binders.find(x => x.id === activeBinderId);
      if (!b) return;
      const maxS = Math.max(1, Math.ceil(b.totalPages / 2)) - 1;
      if (e.key === 'ArrowLeft' && currentSpreadIndex > 0) { currentSpreadIndex--; pendingSwapSlot = null; renderBinderView(); }
      if (e.key === 'ArrowRight' && currentSpreadIndex < maxS) { currentSpreadIndex++; pendingSwapSlot = null; renderBinderView(); }
    });
    // ==================== GAME SWITCHER (MAGIC | POKÉMON) ====================
    let activeTcgMode = 'mtg'; // 'mtg' | 'pokemon'

    function setActiveTcgMode(mode) {
      activeTcgMode = mode;
      const isPkmn = mode === 'pokemon';

      document.getElementById('switchMtgBtn')?.classList.toggle('active-mtg', !isPkmn);
      document.getElementById('switchPkmnBtn')?.classList.toggle('active-pkmn', isPkmn);

      document.querySelector('.nav-tabs')?.classList.toggle('hidden', isPkmn);
      document.querySelector('.mobile-nav')?.classList.toggle('hidden', isPkmn);

      const pkmnView = document.getElementById('pokemonView');
      if (pkmnView) {
        pkmnView.classList.toggle('hidden', !isPkmn);
        pkmnView.style.display = isPkmn ? 'flex' : 'none';
      }

      if (isPkmn) {
        ['collection', 'search', 'binders', 'decks', 'wishlist', 'market', 'community'].forEach(t => {
          document.getElementById(`view-${t}`)?.classList.add('hidden');
        });
        document.getElementById('loggedUserLabel').textContent = currentUser
          ? `Pokémon Vault: @${extractDisplayUsername(currentUser)}`
          : 'Pokémon TCG • Offline Local Mode';
      } else {
        document.getElementById('loggedUserLabel').textContent = currentUser
          ? `Vault: @${extractDisplayUsername(currentUser)}`
          : 'Offline Local Mode';
        switchTab(activeTab || 'collection');
      }
    }

    document.getElementById('switchMtgBtn')?.addEventListener('click', () => setActiveTcgMode('mtg'));
    document.getElementById('switchPkmnBtn')?.addEventListener('click', () => setActiveTcgMode('pokemon'));
  </script>
  <script type="module">
    // ==================== POKÉMON TCG ENGINE & SUPABASE SYNC ====================
    const PKMN_TABLE = 'pokemon_collection';
    const PKMN_CACHE_TABLE = 'pokemon_cards';
    let pokemonCards = JSON.parse(localStorage.getItem('burningmanadex_pkmn_cards') || '[]');

    function savePokemonLocal() {
      localStorage.setItem('burningmanadex_pkmn_cards', JSON.stringify(pokemonCards));
    }

    async function loadPokemonFromSupabase() {
      if (!window.sb || !window.currentUser) return;
      const { data, error } = await window.sb
        .from(PKMN_TABLE)
        .select('*')
        .eq('user_id', window.currentUser.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao carregar Pokémon do Supabase:', error);
        return;
      }

      if (Array.isArray(data)) {
        const cardIds = [...new Set(data.map(r => r.card_id).filter(Boolean))];
        let dbCacheMap = {};
        if (cardIds.length) {
          const { data: cachedRows } = await window.sb
            .from(PKMN_CACHE_TABLE)
            .select('*')
            .in('card_id', cardIds);
          if (Array.isArray(cachedRows)) {
            cachedRows.forEach(cr => { dbCacheMap[cr.card_id] = cr; });
          }
        }

        const enriched = await Promise.all(data.map(async (row) => {
          const dbMeta = dbCacheMap[row.card_id];
          if (dbMeta && (dbMeta.image_small || dbMeta.name)) {
            return { ...dbMeta, ...row };
          }
          const localCached = pokemonCards.find(c => c.card_id === row.card_id);
          if (localCached && localCached.image_small) {
            return { ...localCached, ...row };
          }
          try {
            const langPath = (row.language || 'EN').toLowerCase() === 'jp' ? 'ja' : (row.language || 'en').toLowerCase();
            const res = await fetch(`https://api.tcgdex.net/v2/${langPath}/cards/${encodeURIComponent(row.card_id)}`);
            if (res.ok) {
              const raw = await res.json();
              return {
                ...row,
                name: raw.name || row.card_id,
                set_id: raw.set?.id || '',
                set_name: raw.set?.name || '',
                number: raw.localId || '',
                image_small: raw.image ? `${raw.image}/low.webp` : '',
                image_large: raw.image ? `${raw.image}/high.webp` : '',
                market_price: raw.pricing?.cardmarket?.trend ?? raw.pricing?.cardmarket?.avg ?? 0
              };
            }
          } catch (e) {}
          return { ...row, name: row.card_id };
        }));

        pokemonCards = enriched;
        savePokemonLocal();
        renderPokemonVault();
      }
    }

    function renderPokemonVault() {
      const container = document.getElementById('pkmnWorkspaceContent');
      const statsEl = document.getElementById('pkmnVaultStats');
      if (!container) return;

      const totalQty = pokemonCards.reduce((acc, c) => acc + (Number(c.quantity) || 1), 0);
      const totalVal = pokemonCards.reduce((acc, c) => acc + ((Number(c.market_price) || 0) * (Number(c.quantity) || 1)), 0);

      if (statsEl) {
        statsEl.textContent = `${totalQty} cards • €${totalVal.toFixed(2)} • ${window.currentUser ? 'Connected to Supabase' : 'Local Mode'}`;
      }

      if (!pokemonCards.length) {
        container.style.textAlign = 'center';
        container.innerHTML = `
          <div style="padding:28px 12px;">
            <div style="font-size:14px; font-weight:700; color:var(--text-main); margin-bottom:6px;">Your Pokémon Vault is empty</div>
            <div style="font-size:12px; color:var(--text-muted);">Click <strong>+ Add Card</strong> above to search TCGdex and add cards to your collection.</div>
          </div>
        `;
        return;
      }

      container.style.textAlign = 'left';
      container.innerHTML = `
        <div class="cards-grid">
          ${pokemonCards.map((c, idx) => `
            <div class="tcg-card" style="cursor:default;">
              <div>
                <div class="card-art-wrap">
                  <img src="${c.image_small || c.image_large || ''}" alt="${c.name || c.card_id}" loading="lazy" />
                  <span class="qty-badge">×${c.quantity || 1}</span>
                  <div class="card-bottom-tags">
                    <span class="mini-tag">${c.variant || 'normal'} • ${c.condition || 'NM'}</span>
                    <span class="mini-tag neon">#${c.number || ''}</span>
                  </div>
                </div>
                <div class="card-meta">
                  <div class="card-name" title="${c.name || c.card_id}">${c.name || c.card_id}</div>
                  <div class="card-set">${c.set_name || c.set_id || ''}</div>
                </div>
              </div>
              <div class="card-footer">
                <span class="card-price">${c.market_price != null ? `€${Number(c.market_price).toFixed(2)}` : 'No €'}</span>
                <div class="quick-qty-bar">
                  <button type="button" class="quick-qty-btn" onclick="updatePkmnQty(${idx}, -1)">−</button>
                  <span class="mono" style="font-size:11px; font-weight:800; padding:0 4px;">${c.quantity || 1}</span>
                  <button type="button" class="quick-qty-btn" onclick="updatePkmnQty(${idx}, 1)">+</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    window.updatePkmnQty = async function(index, delta) {
      const item = pokemonCards[index];
      if (!item) return;

      const newQty = (Number(item.quantity) || 1) + delta;

      if (newQty <= 0) {
        pokemonCards.splice(index, 1);
        if (window.sb && window.currentUser && item.id) {
          await window.sb.from(PKMN_TABLE).delete().eq('id', item.id);
        }
      } else {
        item.quantity = newQty;
        if (window.sb && window.currentUser && item.id) {
          await window.sb.from(PKMN_TABLE).update({ quantity: newQty }).eq('id', item.id);
        }
      }

      savePokemonLocal();
      renderPokemonVault();
    };

    // Abrir / Fechar Modal de Pesquisa Pokémon
    document.getElementById('openPkmnAddModalBtn')?.addEventListener('click', () => {
      document.getElementById('pkmnAddModal')?.classList.remove('hidden');
      setTimeout(() => document.getElementById('pkmnSearchInput')?.focus(), 50);
    });

    document.getElementById('closePkmnAddModalBtn')?.addEventListener('click', () => {
      document.getElementById('pkmnAddModal')?.classList.add('hidden');
    });

    // Submeter Pesquisa no TCGdex
    document.getElementById('pkmnSearchForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const query = document.getElementById('pkmnSearchInput')?.value || '';
      const lang = document.getElementById('pkmnLangSelect')?.value || 'en';
      const statusEl = document.getElementById('pkmnSearchStatus');
      const resultsEl = document.getElementById('pkmnSearchResults');

      if (!query.trim()) return;
      if (!window.PokemonApi?.searchPokemonCards) {
        statusEl.textContent = 'Erro: pokemonApi.js não carregado. Verifica o caminho ./js/pokemon/pokemonApi.js';
        return;
      }

      statusEl.textContent = `A pesquisar "${query}" no TCGdex...`;
      resultsEl.innerHTML = '';

      try {
        const cardsFound = await window.PokemonApi.searchPokemonCards(query, lang);
        const validCards = cardsFound.filter(c => c.imageSmall);
        statusEl.textContent = `${validCards.length} cartas encontradas (a mostrar até 40):`;

        resultsEl.innerHTML = validCards.slice(0, 40).map((card, i) => `
          <div class="api-item">
            <div>
              <div class="api-item-art-wrap">
                <img src="${card.imageSmall}" alt="${card.name}" loading="lazy" />
              </div>
              <div style="font-size:12px; font-weight:700; margin-top:6px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${card.name}</div>
              <div style="font-size:10px; color:var(--text-muted);">#${card.localId || ''} • ${card.id}</div>
            </div>
            <div style="display:flex; gap:4px; margin-top:2px;">
              <select id="pkmnVar-${i}" class="select-dark" style="flex:1; padding:4px 5px; font-size:10px;">
                <option value="normal">Normal</option>
                <option value="reverse_holo">Reverse</option>
                <option value="holo">Holo</option>
                <option value="first_edition">1st Ed</option>
                <option value="promo">Promo</option>
              </select>
              <select id="pkmnCond-${i}" class="select-dark" style="width:52px; padding:4px 4px; font-size:10px;">
                <option value="NM" selected>NM</option>
                <option value="MT">MT</option>
                <option value="EX">EX</option>
                <option value="GD">GD</option>
                <option value="LP">LP</option>
                <option value="PL">PL</option>
              </select>
            </div>
            <button type="button" class="btn-neon" style="background:#facc15; color:#09090b; font-size:11px; padding:6px; width:100%;" onclick="addPokemonCardToVault('${card.id}', '${lang}', this, ${i})">
              + Add to Vault
            </button>
          </div>
        `).join('');
      } catch (err) {
        console.error(err);
        statusEl.textContent = `Erro na pesquisa: ${err.message}`;
      }
    });

    // Obter detalhes e guardar na tabela do Supabase com as colunas exatas do schema
    window.addPokemonCardToVault = async function(cardId, lang, btnEl, rowIdx = null) {
      const selectedVariant = rowIdx !== null ? (document.getElementById(`pkmnVar-${rowIdx}`)?.value || 'normal') : 'normal';
      const selectedCond = rowIdx !== null ? (document.getElementById(`pkmnCond-${rowIdx}`)?.value || 'NM') : 'NM';
      if (btnEl) {
        btnEl.disabled = true;
        btnEl.textContent = 'Adding...';
      }

      try {
        let cardDetails = null;
        if (window.sb && window.PokemonApi?.getAndCachePokemonCard) {
          cardDetails = await window.PokemonApi.getAndCachePokemonCard(window.sb, cardId, lang);
        } else {
          const res = await fetch(`https://api.tcgdex.net/v2/${lang}/cards/${encodeURIComponent(cardId)}`);
          const raw = await res.json();
          cardDetails = {
            card_id: raw.id,
            name: raw.name,
            set_id: raw.set?.id ?? 'unknown',
            set_name: raw.set?.name ?? 'Unknown Set',
            number: raw.localId ?? '',
            rarity: raw.rarity ?? null,
            image_small: raw.image ? `${raw.image}/low.webp` : null,
            image_large: raw.image ? `${raw.image}/high.webp` : null,
            market_price: raw.pricing?.cardmarket?.trend ?? raw.pricing?.cardmarket?.avg ?? null,
          };
        }

        const dbLang = lang === 'ja' ? 'JP' : lang.toUpperCase();
        const existing = pokemonCards.find(c =>
          c.card_id === cardDetails.card_id &&
          (c.language || 'EN') === dbLang &&
          (c.variant || 'normal') === selectedVariant &&
          (c.condition || 'NM') === selectedCond
        );

        if (existing) {
          existing.quantity = (Number(existing.quantity) || 1) + 1;
          if (window.sb && window.currentUser && existing.id) {
            await window.sb
              .from(PKMN_TABLE)
              .update({ quantity: existing.quantity })
              .eq('id', existing.id);
          }
        } else {
          const dbPayload = {
            user_id: window.currentUser?.id,
            binder_id: null,
            card_id: cardDetails.card_id,
            quantity: 1,
            variant: selectedVariant,
            condition: selectedCond,
            language: dbLang,
            is_graded: false,
            grade_company: null,
            grade_value: null,
            purchase_price: null,
            notes: null
          };

          let insertedRow = { ...dbPayload, created_at: new Date().toISOString() };

          if (window.sb && window.currentUser) {
            const { data, error } = await window.sb
              .from(PKMN_TABLE)
              .insert(dbPayload)
              .select()
              .single();

            if (error) {
              console.error('Erro ao inserir no Supabase:', error);
              alert(`Erro Supabase: ${error.message}`);
            } else if (data) {
              insertedRow = data;
            }
          }

          pokemonCards.unshift({ ...cardDetails, ...insertedRow });
        }

        savePokemonLocal();
        renderPokemonVault();

        if (btnEl) {
          btnEl.textContent = '✓ Added!';
          setTimeout(() => {
            btnEl.disabled = false;
            btnEl.textContent = '+ Add to Vault';
          }, 900);
        }
      } catch (err) {
        console.error(err);
        if (btnEl) {
          btnEl.disabled = false;
          btnEl.textContent = 'Retry';
        }
      }
    };

    document.getElementById('switchPkmnBtn')?.addEventListener('click', () => {
      renderPokemonVault();
      loadPokemonFromSupabase();
    });

    window.addEventListener('bm:user-authenticated', () => {
      loadPokemonFromSupabase();
    });

    renderPokemonVault();
    if (window.currentUser) loadPokemonFromSupabase();
  </script>
</body>
</html>
