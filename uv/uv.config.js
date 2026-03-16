/**
 * uv.config.js  — Ultraviolet プロキシ設定
 *
 * ⚠ BARE_SERVER を自分のサーバー URL に書き換えてください
 *    例: 'https://your-bare.onrender.com/'
 */

// ── デプロイ先の Bare Server URL ─────────────────────────────────────
const BARE_SERVER = '/bare/';   // ← Render URL に書き換え（末尾スラッシュ必須）
// ─────────────────────────────────────────────────────────────────────

self.__uv$config = {
  // ① すべてのプロキシリクエストが通るパス
  prefix: '/uv/service/',

  // ② URL エンコーダー（Base64 xor スクランブル）
  encodeUrl: Ultraviolet.codec.xor.encode,
  decodeUrl: Ultraviolet.codec.xor.decode,

  // ③ Service Worker スクリプトのパス
  handler: '/uv/uv.handler.js',

  // ④ Bare Server エンドポイント（1つ以上指定可）
  bare: [BARE_SERVER],

  // ⑤ その他オプション
  assets: '/uv/',           // UV の静的アセットパス
  bundle: '/uv/uv.bundle.js',
  config: '/uv/uv.config.js',
  sw: '/uv/uv.sw.js',
};
