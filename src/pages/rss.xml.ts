import rss from '@astrojs/rss';
import type { APIContext, ImageMetadata } from 'astro';
import { excerpt, getPosts, postUrl, type Post } from '../lib/posts';
import { SITE } from '../site';

const images = import.meta.glob<ImageMetadata>('../content/**/*.{png,jpg,jpeg,webp,gif,avif}', {
  eager: true,
  import: 'default',
});

/** Astro leaves placeholders for a post's local images; feeds need full image addresses. */
function feedHtml(post: Post, site: URL) {
  return post.rendered?.html.replace(/<img __ASTRO_IMAGE_="([^"]*)"[^>]*>/g, (_, data: string) => {
    const { src, alt = '' } = JSON.parse(
      data.replace(/&quot;|&#x22;|&#34;/g, '"').replace(/&amp;|&#x26;|&#38;/g, '&'),
    );
    const file = new URL(src, `file:///content/${post.collection}/${post.id}.md`).pathname;
    const image = images[`..${decodeURIComponent(file)}`];
    if (!image) return '';
    const safeAlt = alt.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    return `<img src="${new URL(image.src, site)}" alt="${safeAlt}">`;
  });
}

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
      content: feedHtml(post, context.site!),
    })),
  });
}
