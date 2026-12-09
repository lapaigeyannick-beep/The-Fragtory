const COOKIE = 'fragtory_admin';
const encoder = new TextEncoder();
function b64(bytes) { return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
async function signature(value, secret) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), {name:'HMAC',hash:'SHA-256'}, false, ['sign']);
  return b64(await crypto.subtle.sign('HMAC', key, encoder.encode(value)));
}
export async function makeSession(secret) {
  const payload = `${Date.now() + 7*24*60*60*1000}`;
  return `${payload}.${await signature(payload,secret)}`;
}
export async function isAdmin(request, secret) {
  if (!secret) return false;
  const raw = request.headers.get('Cookie') || '';
  const token = raw.split(';').map(v=>v.trim()).find(v=>v.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
  if (!token) return false;
  const [expires,sig] = token.split('.');
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  return sig === await signature(expires,secret);
}
export function sessionCookie(value) { return `${COOKIE}=${value}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800`; }
export function clearCookie() { return `${COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`; }
export function json(data,status=200,headers={}) { return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers}}); }
export async function requireAdmin(request,env) { return isAdmin(request,env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD); }
