export async function onRequest({request,env}) {
  if (!env.IMAGES) return new Response('Image storage is not configured.',{status:503});
  const key=new URL(request.url).searchParams.get('key');
  if (!key || !/^products\/[a-zA-Z0-9._-]+$/.test(key)) return new Response('Not found',{status:404});
  const object=await env.IMAGES.get(key);
  if (!object) return new Response('Not found',{status:404});
  const headers=new Headers();object.writeHttpMetadata(headers);headers.set('etag',object.httpEtag);return new Response(object.body,{headers});
}
