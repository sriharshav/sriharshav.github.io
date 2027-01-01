// Creates a post file:
//   npm run note -- "Text of the note"
//   npm run article -- "Title of the article"
import { mkdirSync, writeFileSync } from 'node:fs';

const [kind, ...words] = process.argv.slice(2);
const text = words.join(' ').trim();

if (!['note', 'article'].includes(kind) || !text) {
  console.error('Usage: npm run note -- "Text"   or   npm run article -- "Title"');
  process.exit(1);
}

const pad = (n) => String(Math.trunc(n)).padStart(2, '0');
const now = new Date();
const day = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
const offset = -now.getTimezoneOffset();
const zone = `${offset < 0 ? '-' : '+'}${pad(Math.abs(offset) / 60)}:${pad(Math.abs(offset) % 60)}`;

const slug = text
  .normalize('NFKD')
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, '')
  .trim()
  .split(/[\s-]+/)
  .slice(0, kind === 'note' ? 6 : 12)
  .join('-');

const dir = `src/content/${kind}s`;
const file =
  kind === 'note'
    ? `${dir}/${day}-${slug || time.replaceAll(':', '')}.md`
    : `${dir}/${slug || day}.md`;
const body =
  kind === 'note'
    ? `---\ndate: ${day}T${time}${zone}\n---\n\n${text}\n`
    : `---\ntitle: ${JSON.stringify(text)}\ndescription: "One-sentence summary"\ndate: ${day}\ndraft: true\n---\n\nStart writing here.\n`;

mkdirSync(dir, { recursive: true });
try {
  writeFileSync(file, body, { flag: 'wx' });
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.error(`${file} already exists, so nothing was changed.`);
  process.exit(1);
}
console.log(`Created ${file}`);
