import {requireAdmin,json} from './_lib/auth.js';

function validKey(key) {
  return typeof key === 'string' && /^products\/[a-zA-Z0-9._-]+$/.test(key);
}

export async function onRequestGet({request,env}) {
  if (!env.IMAGES) return new Response('Image storage is not configured.',{status:503});
  const key=new URL(request.url).searchParams.get('key');
  if (!validKey(key)) return new Response('Not found',{status:404});
  const object=await env.IMAGES.get(key);
  if (!object) return new Response('Not found',{status:404});
  const headers=new Headers();object.writeHttpMetadata(headers);headers.set('etag',object.httpEtag);return new Response(object.body,{headers});
}

export async function onRequestDelete({request,env}) {
  if (!await requireAdmin(request,env)) return json({error:'Not authorised.'},401);
  if (!env.IMAGES || !env.DB) return json({error:'Image storage or database is not configured.'},503);
  const key=new URL(request.url).searchParams.get('key');
  if (!validKey(key)) return json({error:'Invalid image key.'},400);

  const {results=[]}=await env.DB.prepare('SELECT data FROM products').all();
  const referenced=results.some(row => {
    let product; try { product=JSON.parse(row.data); } catch { return false; }
    return (product.items||[]).some(item => [item.image,...(item.images||[])].some(value => {
      if (typeof value !== 'string') return false;
      try { return new URL(value,'https://the-fragtory.invalid').searchParams.get('key') === key; }
      catch { return false; }
    }));
  });
  if (referenced) return json({error:'This photo is still used by a product and was kept.'},409);

  await env.IMAGES.delete(key);
  return json({ok:true});
}
