/**
 * uv.sw.js — Ultraviolet Service Worker
 *
 * このファイルはブラウザ内バックグラウンドで動作し、
 * すべての fetch イベントを傍受してプロキシ経由に書き換えます。
 *
 * CDN から UV バンドルを importScripts で読み込みます。
 * （本番環境では npm ビルドしたローカルファイルを使うことを推奨）
 */

// UV バンドルと設定を読み込む
importScripts('/uv/uv.bundle.js');
importScripts('/uv/uv.config.js');

// Ultraviolet SW インスタンスを作成
const sw = new UVServiceWorker();

// ── fetch イベント ────────────────────────────────────────────────────
self.addEventListener('fetch', event => {
  // UV スコープ外のリクエストはスキップ
  if (!event.request.url.startsWith(location.origin + __uv$config.prefix)) return;

  // UV にリクエストを委譲
  event.respondWith(
    sw.fetch(event).catch(err => {
      console.error('[UV SW] fetch error:', err);
      return new Response(
        `<h2 style="font-family:monospace;padding:2rem">
          ⚠ プロキシエラー<br>
          <small style="color:#888">${err.message}</small>
        </h2>`,
        { status: 500, headers: { 'Content-Type': 'text/html' } }
      );
    })
  );
});

// ── install / activate ────────────────────────────────────────────────
self.addEventListener('install', () => {
  console.log('[UV SW] installed');
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('[UV SW] activated');
  event.waitUntil(clients.claim());
});
