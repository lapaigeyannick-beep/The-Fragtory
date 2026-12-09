import {json,requireAdmin} from './_lib/auth.js';
export async function onRequestGet({request,env}) { return json({authenticated:await requireAdmin(request,env)}); }
