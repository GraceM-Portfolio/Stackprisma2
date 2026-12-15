
export type ArticleSection = {
  heading: string
  paragraphs: string[]
  quote?: string
}

export type Article = {
  slug: string
  featured?: boolean
  category: string
  title: string
  excerpt: string
  subtitle: string
  date: string
  readingTime: string
  sections: ArticleSection[]
}

export const articles: Article[] = [
  {
    slug: 'why-a-better-system-starts-with-knowing-what-is-not-working',
    featured: true,
    category: 'Business',
    title: 'A Better System Starts With Knowing What Is Not Working',
    excerpt:
      'Before introducing another tool or workflow, understand where your current way of working is breaking down.',
    subtitle:
      'Better organisation is not about adding more tools. It is about making the work you already do easier to manage.',
    date: 'December 2026',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'Start with the friction',
        paragraphs: [
          'Every business has processes that take more time than they should. Information gets misplaced, tasks are forgotten, and routine decisions become unnecessarily complicated.',
          'These problems are easy to overlook because they often become part of the daily routine. But repeated friction is usually a sign that a process needs attention.',
        ],
      },
      {
        heading: 'Understand before you organise',
        paragraphs: [
          'A new template or productivity tool will not automatically solve an unclear process. First identify what needs to happen, who is responsible, and where information should live.',
          'Once those questions have answers, choosing a practical system becomes much easier.',
        ],
        quote: 'Clarity should come before complexity.',
      },
      {
        heading: 'Build around the way you work',
        paragraphs: [
          'The most useful systems support real working habits. They make important information easier to find, reduce repeated work, and give people a clearer view of what needs attention.',
          'Start with one process. Improve it, use it consistently, and expand only when there is a genuine need.',
        ],
      },
    ],
  },
  {
    slug: 'building-a-business-that-does-not-depend-on-memory',
    category: 'Business',
    title: 'Building a Business That Does Not Depend on Memory',
    excerpt:
      'A business becomes easier to manage when important information, responsibilities and recurring tasks have a reliable home.',
    subtitle:
      'Your business should not rely on remembering every detail. Good processes make information accessible when it matters.',
    date: 'December 2026',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'Memory is not a business system',
        paragraphs: [
          'Remembering client conversations, deadlines, payments and follow-ups becomes increasingly difficult as a business grows.',
          'When essential information exists only in someone’s head, even simple tasks can become difficult to track.',
        ],
      },
      {
        heading: 'Create one reliable source of information',
        paragraphs: [
          'A central workspace can bring together client details, project updates, recurring tasks and important documents.',
          'The goal is not to document everything. It is to make the information needed to run the business easy to locate and maintain.',
        ],
        quote: 'A good process makes the next step clear.',
      },
      {
        heading: 'Make consistency easier',
        paragraphs: [
          'Simple checklists, reusable templates and clearly assigned responsibilities reduce the need to start from scratch.',
          'Build a system that is straightforward enough to use every day. Consistency matters more than complexity.',
        ],
      },
    ],
  },
  {
    slug: 'your-digital-workspace-should-work-as-hard-as-you-do',
    category: 'Productivity',
    title: 'Your Digital Workspace Should Work as Hard as You Do',
    excerpt:
      'A useful digital workspace brings your priorities, projects and information together without creating more work.',
    subtitle:
      'The right digital environment should help you focus on the work, not spend your time managing the tools.',
    date: 'December 2026',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'Less searching, more doing',
        paragraphs: [
          'Switching between scattered documents, notes and task lists creates unnecessary friction.',
          'A well-organised workspace gives important information a clear structure and makes everyday tasks easier to manage.',
        ],
      },
      {
        heading: 'Choose tools with a purpose',
        paragraphs: [
          'Not every process needs another application. Start by identifying what you need to manage, then choose tools that support those needs.',
          'A simple workspace that you understand and maintain is more valuable than an elaborate setup that quickly becomes outdated.',
        ],
      },
      {
        heading: 'Keep improving the experience',
        paragraphs: [
          'Your workflow will change as your responsibilities and priorities change. Review your workspace periodically and remove anything that no longer serves a purpose.',
          'A digital workspace should evolve with the way you work.',
        ],
        quote: 'The best workspace is one that makes work feel clearer.',
      },
    ],
  },
]

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}
