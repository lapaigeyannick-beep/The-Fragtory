import {json,requireAdmin} from './_lib/auth.js';
export async function onRequestPost({request,env}) {
  if (!await requireAdmin(request,env)) return json({error:'Not authorised.'},401);
  if (!env.IMAGES) return json({error:'Image storage is not configured yet.'},503);
  const form=await request.formData();const file=form.get('file');
  if (!(file instanceof File) || !file.size) return json({error:'Choose an image first.'},400);
  if (!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type)) return json({error:'Use JPG, PNG, WebP or AVIF.'},415);
  if (file.size>8*1024*1024) return json({error:'Maximum image size is 8 MB.'},413);
  const ext=({ 'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/avif':'avif'})[file.type];const key=`products/${crypto.randomUUID()}.${ext}`;
  await env.IMAGES.put(key,file.stream(),{httpMetadata:{contentType:file.type,cacheControl:'public, max-age=31536000, immutable'}});
  return json({url:`/api/images?key=${encodeURIComponent(key)}`});
}
