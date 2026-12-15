
export type ArticleSection = {
  heading: string
  paragraphs: string[]
  quote?: string
}

export type Article = {
  slug: string
  title: string
  subtitle: string
  excerpt: string
  category: string
  date: string
  readingTime: string
  featured?: boolean
  sections: ArticleSection[]
}

export const articles: Article[] = [
  {
    slug: 'why-a-better-system-starts-with-knowing-what-is-not-working',
    title: 'Why a Better System Starts With Knowing What Is Not Working',
    subtitle:
      'Before adding another tool, template or routine, take a closer look at the way you currently work.',
    excerpt:
      'The answer to a more organised working life is not always another productivity tool. Sometimes it begins with understanding what is already getting in your way.',
    category: 'Productivity',
    date: 'December 2026',
    readingTime: '5 min read',
    featured: true,
    sections: [
      {
        heading: 'Start with the friction',
        paragraphs: [
          'When work begins to feel disorganised, the instinct is often to look for a new solution. A new app, a different planner or a more elaborate routine can seem like the missing piece.',
          'But adding another tool to an unclear process rarely creates clarity. It can simply give the confusion another place to live.',
          'A more useful starting point is to identify where the friction actually happens. Are tasks being forgotten? Are priorities constantly changing? Is information difficult to find? Or are too many responsibilities competing for the same attention?',
        ],
      },
      {
        heading: 'Understand before you organise',
        paragraphs: [
          'Spend some time observing how your work moves from idea to completion. Notice where you pause, repeat work, lose information or depend on memory.',
          'These patterns tell you more about what you need than a list of popular productivity tools ever could.',
          'The aim is not to build the most complicated system. It is to understand the few recurring problems that make your everyday work harder than it needs to be.',
        ],
        quote:
          'A useful system does not add more work. It makes existing work easier to manage.',
      },
      {
        heading: 'Build around the way you work',
        paragraphs: [
          'Once the problem is clear, choose a structure that addresses it. A simple task list may be enough for managing priorities. A project dashboard may help when several deadlines and responsibilities overlap.',
          'The right solution should fit the way you think, the work you do and the amount of maintenance you can realistically manage.',
        ],
      },
      {
        heading: 'Keep what works',
        paragraphs: [
          'A system should be allowed to evolve. Review it occasionally, remove steps that no longer serve a purpose and adjust it when your responsibilities change.',
          'Organisation is not a one-time achievement. It is the ongoing practice of making your work easier to understand and manage.',
        ],
      },
    ],
  },
  {
    slug: 'building-a-business-that-does-not-depend-on-memory',
    title: 'Building a Business That Does Not Depend on Memory',
    subtitle:
      'Small operational habits can make the difference between constantly keeping up and working with confidence.',
    excerpt:
      'When every client detail, deadline and follow-up lives in your head, growth becomes difficult to manage. A few simple structures can change that.',
    category: 'Business',
    date: 'December 2026',
    readingTime: '6 min read',
    sections: [
      {
        heading: 'Memory is not an operating system',
        paragraphs: [
          'Running a business often means moving between conversations, projects, payments, deadlines and decisions. In the early stages, it can feel manageable to remember most of it.',
          'As the workload grows, however, small details become easier to miss. A follow-up is delayed. A client request gets buried. A task is completed twice because nobody can find the original update.',
          'The problem is not necessarily a lack of discipline. It is that too much important information has no reliable place to live.',
        ],
      },
      {
        heading: 'Give recurring work a home',
        paragraphs: [
          'Start by identifying the information you repeatedly need. Client details, project status, outstanding tasks, deadlines and financial records are common examples.',
          'Create a consistent place for each type of information. This could be a simple spreadsheet, a shared workspace or a structured project dashboard.',
          'The tool matters less than the habit of recording information consistently and knowing where to find it later.',
        ],
      },
      {
        heading: 'Create repeatable processes',
        paragraphs: [
          'If you perform the same task repeatedly, document the essential steps. A client onboarding checklist, project handover document or standard proposal structure can reduce unnecessary decisions.',
          'Repeatable processes make it easier to maintain quality, especially when several projects are happening at once.',
        ],
        quote:
          'Good business operations make important details easier to find, follow and repeat.',
      },
      {
        heading: 'Make room for growth',
        paragraphs: [
          'A business does not need an elaborate operations department to benefit from structure. It needs a few dependable habits and tools that support the work already being done.',
          'Build those foundations early. They make it easier to delegate, review progress and spend more time on the parts of the business that need your attention.',
        ],
      },
    ],
  },
  {
    slug: 'your-digital-workspace-should-work-as-hard-as-you-do',
    title: 'Your Digital Workspace Should Work as Hard as You Do',
    subtitle:
      'A digital workspace should reduce the effort of managing your work, not become another project to maintain.',
    excerpt:
      'A well-designed digital workspace brings your priorities, information and active projects together without overwhelming you with unnecessary complexity.',
    category: 'Guides',
    date: 'December 2026',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'More features do not always mean more value',
        paragraphs: [
          'Digital workspaces can be incredibly useful. They can bring notes, tasks, projects and reference material into one organised environment.',
          'But it is easy to spend more time designing a workspace than actually using it. Too many pages, categories and dashboards can make simple tasks feel complicated.',
          'A workspace should support the work. It should not become the work.',
        ],
      },
      {
        heading: 'Design around your priorities',
        paragraphs: [
          'Begin with the information you need to see regularly. Your active projects, upcoming deadlines, important tasks and frequently used resources are often enough to form a useful starting dashboard.',
          'Keep the most important information visible. Move less frequently used material into clearly labelled sections rather than filling the main view with everything at once.',
        ],
      },
      {
        heading: 'Make navigation predictable',
        paragraphs: [
          'A good workspace should make it obvious where information belongs. Use clear names, consistent categories and a structure that does not change every week.',
          'When you return to a project after several days, you should be able to understand its status without searching through multiple disconnected pages.',
        ],
        quote:
          'The best workspace is not the one with the most features. It is the one you can actually use.',
      },
      {
        heading: 'Review and simplify',
        paragraphs: [
          'Your workspace should change as your work changes. Remove outdated sections, archive completed projects and adjust views that no longer help you make decisions.',
          'Keep the structure intentional. A little consistency can make a significant difference to how easily you manage your digital work.',
        ],
      },
    ],
  },
]

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}
