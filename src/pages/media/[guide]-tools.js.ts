import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import guides from '../../data/interactive-guides.json';

// Only registered, prerendered guides have a script endpoint.
export function getStaticPaths() {
  return Object.values(guides).map(({key}) => ({
    params: { guide: key },
    props: { filename: key + '-tools.html' },
  }));
}

export const GET: APIRoute = ({props}) => {
  const html = readFileSync(join(process.cwd(), 'public/downloads', props.filename), 'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  if (!script) throw new Error('Missing calculator script in ' + props.filename);
  return new Response(script, {headers: {'Content-Type': 'text/javascript; charset=utf-8'}});
};
