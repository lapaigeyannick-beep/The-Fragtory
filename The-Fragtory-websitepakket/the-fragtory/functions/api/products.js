import {json,requireAdmin} from './_lib/auth.js';
const validItem = x => x && typeof x.id==='string' && typeof x.label==='string' && Number.isFinite(Number(x.price)) && Number(x.price)>=0 && Number.isInteger(Number(x.stock)) && Number(x.stock)>=0 && typeof x.image==='string';
const validProduct = p => p && typeof p.id==='string' && typeof p.name==='string' && p.name.trim() && ['LPS','SPS','Soft Corals'].includes(p.category) && ['sizes','wysiwyg'].includes(p.mode) && Array.isArray(p.items) && p.items.length>0 && p.items.every(validItem);
export async function onRequestGet({env}) {
  if (!env.DB) return json({error:'Database is not configured.'},503);
  const {results=[]}=await env.DB.prepare('SELECT data FROM products ORDER BY sort_order, id').all();
  return json(results.map(r=>{const product=JSON.parse(r.data);for(const item of product.items||[]){if(typeof item.image==='string' && item.image.startsWith('/api/images/')){const key=item.image.slice('/api/images/'.length);item.image=`/api/images?key=${encodeURIComponent(key)}`;}}return product;}));
}
export async function onRequestPost({request,env}) {
  if (!await requireAdmin(request,env)) return json({error:'Not authorised.'},401);
  if (!env.DB) return json({error:'Database is not configured.'},503);
  let p; try { p=await request.json(); } catch { return json({error:'Invalid JSON.'},400); }
  if (!validProduct(p)) return json({error:'Check the product fields, price, stock and at least one item/size.'},400);
  const existing=await env.DB.prepare('SELECT data FROM products WHERE id=?1').bind(p.id).first();
  if(existing?.data){const previous=JSON.parse(existing.data);if(previous.createdAt)p.createdAt=previous.createdAt;else delete p.createdAt;}
  else p.createdAt=new Date().toISOString();
  await env.DB.prepare('INSERT INTO products (id,data,sort_order) VALUES (?1,?2,?3) ON CONFLICT(id) DO UPDATE SET data=excluded.data').bind(p.id,JSON.stringify(p),Number(p.sortOrder)||0).run();
  return json({ok:true,product:p});
}
export async function onRequestDelete({request,env}) {
  if (!await requireAdmin(request,env)) return json({error:'Not authorised.'},401);
  if (!env.DB) return json({error:'Database is not configured.'},503);
  const id=new URL(request.url).searchParams.get('id');
  if (!id) return json({error:'Missing product id.'},400);
  await env.DB.prepare('DELETE FROM products WHERE id=?1').bind(id).run();
  return json({ok:true});
}
