// Compares the public blog post about this skill with README.md, so the post doesn't go stale.
// Usage: node .github/scripts/check-blog-post.mjs [file.html]
// Prints a markdown list of problems. Exit code: 0 = in step, 1 = out of step, 2 = could not check.
import { readFile } from 'node:fs/promises';

const POST_URL = 'https://www.digitalsamba.com/blog/digital-samba-skill-for-claude';

const decode = (s) => s
  .replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')
  .replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10)))
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&');
const lines = (s) => s.split('\n').map((l) => l.trim().replace(/\s+/g, ' ')).filter(Boolean);

async function main() {
  const readme = await readFile(new URL('../../README.md', import.meta.url), 'utf8');
  let html;
  if (process.argv[2]) {
    html = await readFile(process.argv[2], 'utf8');
  } else {
    const res = await fetch(POST_URL, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`${POST_URL} returned ${res.status}`);
    html = await res.text();
  }
  const start = html.indexOf('id="hs_cos_wrapper_post_body"');
  if (start < 0) throw new Error('post body not found: has the blog theme changed?');
  const body = html.slice(start);

  const readmeCommands = new Set([...readme.matchAll(/```\w*\n([\s\S]*?)```/g)].flatMap((m) => lines(m[1])));
  const postCommands = [...body.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/g)].flatMap((m) => lines(decode(m[1])));
  const problems = [];

  for (const c of postCommands) {
    if (!readmeCommands.has(c)) problems.push(`The post has a command that is not in README.md: \`${c}\``);
  }
  for (const c of readmeCommands) {
    if (/^(\/plugin|npx skills add) /.test(c) && !postCommands.includes(c)) problems.push(`The post is missing an install command: \`${c}\``);
  }
  // Counts go out of date with every release, so the post should not have any
  for (const m of decode(body).matchAll(/\b\d+\s+(?:REST\s+)?(?:API\s+)?(?:endpoints|(?:integration\s+)?patterns)\b/gi)) {
    problems.push(`The post states a count that will go stale: "${m[0].replace(/\s+/g, ' ')}"`);
  }

  if (problems.length) {
    console.log(problems.map((p) => `- ${p}`).join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`In step with README.md (${postCommands.length} commands checked)`);
  }
}

main().catch((e) => { console.error(`Could not check the post: ${e.message}`); process.exitCode = 2; });
