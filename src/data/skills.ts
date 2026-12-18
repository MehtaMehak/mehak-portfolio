export interface SkillGroup {
  id: string
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'product-management',
    title: 'Product Management',
    items: [
      'Product Discovery',
      'User Research',
      'Problem Framing',
      'Prioritization',
      'PRDs',
      'KPI Design',
      'Product Metrics',
      'UX Prototyping',
    ],
  },
  {
    id: 'ai-agentic-systems',
    title: 'AI & Agentic Systems',
    items: [
      'Generative AI',
      'RAG',
      'Agentic RAG',
      'AI Agents',
      'Multi-Agent Systems',
      'LLM Workflows',
      'Prompt Engineering',
      'Embeddings',
      'Vector Databases',
      'MCP',
      'Human-in-the-Loop',
    ],
  },
  {
    id: 'development-automation',
    title: 'Development & Automation',
    items: [
      'Python',
      'JavaScript',
      'React.js',
      'Node.js',
      'Express.js',
      'FastAPI',
      'n8n',
      'API Integration',
      'Workflow Automation',
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    items: [
      'SQL',
      'PostgreSQL',
      'Power BI',
      'Excel',
      'DAX',
      'Data Analysis',
      'A/B Testing',
      'Data Visualization',
    ],
  },
]
