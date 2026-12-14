export const siteUrl = 'https://mozy.mcrudra.com';
export const socialImage = `${siteUrl}/assets/og-banner.jpg`;
// `found` is false for unknown addresses (and held stories): those pages get noindex and no canonical URL.
export type PageMeta = { title: string; description: string; ogTitle: string; ogDescription: string; url: string; image: string; type: string; robots: string; found: boolean };
type ArticleSEO = { seo: { titleTag: string; metaDescription: string; ogTitle: string; ogDescription: string } };
export function pageMeta(path: string, article?: ArticleSEO): PageMeta {
  const home = path === '/';
  const blog = path === '/blog';
  const privacy = path === '/privacy';
  const pricing = path === '/pricing';
  const get = path === '/get';
  const title = article?.seo.titleTag ?? (home ? 'Mozy: Walk to Unlock Apps & Earn Screen Time | iPhone, Android' : pricing ? 'Mozy Pricing: Free Trial, Mozy Pro and the Free Plan' : blog ? 'Mozy Journal: App Blockers, Screen Time and Walking' : privacy ? 'Privacy Policy | Mozy' : get ? 'Get Mozy on your phone' : 'Page not found | Mozy');
  const description = article?.seo.metaDescription ?? (home ? 'Mozy is an app blocker you unlock by walking. Every 100 steps earns 3 minutes on Instagram, TikTok or any app you pick. iPhone and Android, 7-day free trial.' : pricing ? 'Mozy pricing: a free download with a 7-day free trial of Mozy Pro. iPhone: $4.99 a month or $29.99 a year (US). Android: a free plan for up to 3 apps.' : blog ? 'Guides from the maker of Mozy: how to block apps on iPhone and Android, walk-to-unlock apps compared, and ways to cut screen time.' : privacy ? 'How Mozy handles your data: no account, your steps and screen time stay on your phone, and anonymous analytics are used only to improve the app and website.' : get ? 'Opens Mozy on the App Store or Google Play, whichever fits your phone.' : 'This page could not be found. Explore the Mozy journal or return home.');
  const found = home || blog || privacy || pricing || get || !!article;
  return {title, description, ogTitle: article?.seo.ogTitle || title, ogDescription: article?.seo.ogDescription || description, url: `${siteUrl}${path}`, image: socialImage, type: article ? 'article' : 'website', robots: home || blog || privacy || pricing || article ? 'index, follow' : 'noindex, follow', found};
}
