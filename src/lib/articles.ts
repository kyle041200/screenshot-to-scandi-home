export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
};

export const articles: Article[] = [
  {
    slug: "leading-when-the-old-answers-no-longer-work",
    title: "Leading When the Old Answers No Longer Work",
    excerpt: "A reflection on finding your footing when familiar leadership playbooks no longer fit the moment.",
    image: "/article-placeholders/old-answers.svg",
    readTime: "5 min read",
  },
  {
    slug: "the-capacity-to-stay-with-what-matters",
    title: "The Capacity to Stay With What Matters",
    excerpt: "Why meaningful development often begins with our ability to remain present, curious, and open.",
    image: "/article-placeholders/capacity.svg",
    readTime: "5 min read",
  },
  {
    slug: "seeing-the-system-not-just-the-symptoms",
    title: "Seeing the System, Not Just the Symptoms",
    excerpt: "A wider lens for understanding the patterns beneath recurring challenges in teams and organizations.",
    image: "/article-placeholders/systems.svg",
    readTime: "5 min read",
  },
  {
    slug: "beyond-reactivity-creating-space-to-choose",
    title: "Beyond Reactivity: Creating Space to Choose",
    excerpt: "Exploring the small but significant shift from automatic responses to more intentional leadership.",
    image: "/article-placeholders/reactivity.svg",
    readTime: "5 min read",
  },
  {
    slug: "the-quiet-work-of-building-trust",
    title: "The Quiet Work of Building Trust",
    excerpt: "Trust grows through everyday interactions. Here is a thoughtful look at what helps it take root.",
    image: "/article-placeholders/trust.svg",
    readTime: "5 min read",
  },
  {
    slug: "becoming-who-your-next-chapter-requires",
    title: "Becoming Who Your Next Chapter Requires",
    excerpt: "A different way to think about growth—not as self-improvement, but as developing new capacity.",
    image: "/article-placeholders/next-chapter.svg",
    readTime: "5 min read",
  },
];

export function findArticle(slug: string): Article | undefined {
  return articles.find(article => article.slug === slug);
}

export function relatedArticles(slug: string, count = 3): Article[] {
  const rest = articles.filter(article => article.slug !== slug);
  return rest.slice(0, count);
}
