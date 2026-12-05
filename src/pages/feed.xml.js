import rss from '@astrojs/rss';
import { getPosts, getSiteMeta } from '../lib/content';

const meta = getSiteMeta();

// Feed readers show the post without the site around it, so root-relative
// links and images ("/uploads/...") must become absolute URLs.
function absolutize(html) {
  return html.replace(/(\s(?:src|href|poster)=["'])\/(?!\/)/g, `$1${meta.siteUrl}/`);
}

export function GET(context) {
  const posts = getPosts().slice(0, 100);
  return rss({
    title: meta.title,
    description: meta.description,
    site: context.site ?? meta.siteUrl,
    items: posts.map((post) => ({
      title: post.title,
      description: post.description ?? post.excerpt ?? '',
      content: absolutize(post.html),
      pubDate: post.date,
      link: post.permalink,
      author: meta.author,
      categories: post.tags
    }))
  });
}
