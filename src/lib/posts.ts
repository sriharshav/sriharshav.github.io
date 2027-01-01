import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../site';

export type Note = CollectionEntry<'notes'>;
export type Article = CollectionEntry<'articles'>;
export type Post = Note | Article;

// Drafts show up in `npm run dev` and are left out of the published site.
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const newestFirst = (a: Post, b: Post) => b.data.date.valueOf() - a.data.date.valueOf();

export const getNotes = async () => (await getCollection('notes', visible)).sort(newestFirst);
export const getArticles = async () => (await getCollection('articles', visible)).sort(newestFirst);
export const getPosts = async (): Promise<Post[]> =>
  [...(await getNotes()), ...(await getArticles())].sort(newestFirst);

export const postUrl = (post: Post) => `/${post.collection}/${post.id}/`;

/** A date written without a time is midnight UTC; show that day as written. */
export function formatDate(date: Date, options: Intl.DateTimeFormatOptions = { dateStyle: 'long' }) {
  const dateOnly = date.toISOString().endsWith('T00:00:00.000Z');
  return new Intl.DateTimeFormat('en-US', {
    ...options,
    timeZone: dateOnly ? 'UTC' : SITE.timeZone,
  }).format(date);
}

/** Notes have no title, so page titles and feeds use their opening words. */
export function excerpt(markdown = '', max = 70) {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= max) return text || 'Note';
  return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
}
