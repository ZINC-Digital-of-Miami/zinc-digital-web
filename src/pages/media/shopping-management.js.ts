import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Serve the exact same code as the offline calculators under the site's self-only script policy.
export const GET: APIRoute = () => {
  const offline = readFileSync(join(process.cwd(), 'public/downloads/shopping-management-calculators.html'), 'utf8');
  const script = offline.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  if (!script) throw new Error('Missing Shopping calculator script');
  return new Response(script, {headers: {'Content-Type': 'text/javascript; charset=utf-8'}});
};
