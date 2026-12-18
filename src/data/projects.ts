export interface FeaturedProject {
  id: string
  title: string
  description: string
  githubUrl: string
  demoUrl?: string
}

export interface MoreProject {
  id: string
  title: string
  githubUrl: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'urban-company-ai-discovery-engine',
    title: 'Urban Company AI Discovery Engine',
    description:
      'An AI-powered research workflow that analyses public customer feedback to identify recurring themes, pain points and product opportunities.',
    githubUrl: 'https://github.com/MehtaMehak/urban-company-ai-discovery-engine',
    demoUrl: 'https://urban-company-ai-discovery-engine-tawny.vercel.app/',
  },
  {
    id: 'insyra',
    title: 'Insyra',
    description:
      'An AI-assisted feedback analysis workflow with source-linked insights, human approval and auditability.',
    githubUrl: 'https://github.com/MehtaMehak/insyra',
    demoUrl: 'https://insyra-six.vercel.app/',
  },
  {
    id: 'voxly',
    title: 'Voxly',
    description: 'An offline desktop voice-dictation application supporting English and Hindi.',
    githubUrl: 'https://github.com/MehtaMehak/voxly',
  },
  {
    id: 'multi-agent-newsletter-automation',
    title: 'Multi-Agent Newsletter Automation',
    description:
      'An n8n workflow using specialised AI agents for research, content generation, editing and newsletter creation.',
    githubUrl: 'https://github.com/MehtaMehak/n8n-multi-agent-newsletter',
  },
]

export const moreProjects: MoreProject[] = [
  {
    id: 'urban-company-retention-mvp',
    title: 'Urban Company Retention MVP',
    githubUrl: 'https://github.com/MehtaMehak/urban-company-mvp',
  },
  {
    id: 'grow-bot',
    title: 'Grow Bot',
    githubUrl: 'https://github.com/MehtaMehak/grow-bot',
  },
  {
    id: 'single-agent-calendar-gmail',
    title: 'Single-Agent Calendar & Gmail',
    githubUrl: 'https://github.com/MehtaMehak/single-agent-calendar-gmail',
  },
  {
    id: 'zomato-conversion-optimization',
    title: 'Zomato Conversion Optimization',
    githubUrl: 'https://github.com/MehtaMehak/zomato-conversion-optimization-product-case',
  },
  {
    id: 'zomato-lite',
    title: 'Zomato Lite',
    githubUrl: 'https://github.com/MehtaMehak/zomato-lite',
  },
  {
    id: 'campus-ai',
    title: 'Campus AI',
    githubUrl: 'https://github.com/MehtaMehak/campus-ai',
  },
]
