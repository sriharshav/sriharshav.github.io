import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { excerpt, getPosts, postUrl } from '../lib/posts';
import { SITE } from '../site';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE.title,
    description: 'Short notes and longer articles.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.collection === 'articles' ? post.data.title : excerpt(post.body),
      description:
        post.collection === 'articles' ? post.data.description : excerpt(post.body, 280),
      pubDate: post.data.date,
      link: postUrl(post),
      content: post.rendered?.html,
    })),
  });
}
