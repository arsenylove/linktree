/* 공용 도구: 암호화(AES-GCM + PBKDF2) · 깃허브용 base64 · HTML 이스케이프 */
const LT = (() => {
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  const b64 = (buf) => {
    const b = new Uint8Array(buf);
    let s = '';
    for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s);
  };
  const unb64 = (str) => Uint8Array.from(atob(str.replace(/\s/g, '')), (c) => c.charCodeAt(0));

  async function key(pass, salt) {
    const base = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 200000, hash: 'SHA-256' },
      base,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function encrypt(text, pass) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(pass, salt), enc.encode(text));
    return { salt: b64(salt), iv: b64(iv), ct: b64(ct) };
  }

  // 비밀번호가 틀리면 에러를 던짐
  async function decrypt(box, pass) {
    const pt = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: unb64(box.iv) },
      await key(pass, unb64(box.salt)),
      unb64(box.ct)
    );
    return dec.decode(pt);
  }

  const toB64 = (str) => b64(enc.encode(str));
  const fromB64 = (str) => dec.decode(unb64(str));

  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 주소 정리: http(s)/mailto만 허용, 없으면 https:// 붙임
  const safeUrl = (u) => {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^(https?:|mailto:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
    return 'https://' + u;
  };

  const ICON = {
    lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  };

  return { encrypt, decrypt, toB64, fromB64, esc, safeUrl, ICON };
})();
