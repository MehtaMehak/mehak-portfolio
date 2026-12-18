export type ExpertiseIcon = 'ai' | 'product' | 'execution'

export interface ExpertiseArea {
  id: string
  title: string
  description: string
  icon: ExpertiseIcon
}

export const expertise: ExpertiseArea[] = [
  {
    id: 'ai-systems',
    icon: 'ai',
    title: 'AI Systems',
    description: 'Building with AI agents, RAG systems and multi-step workflows.',
  },
  {
    id: 'product-management',
    icon: 'product',
    title: 'Product Management',
    description:
      'Product discovery, user research and problem framing to identify meaningful opportunities.',
  },
  {
    id: 'technical-execution',
    icon: 'execution',
    title: 'Technical Execution',
    description:
      'Combining development, automation and data analysis to turn ideas into working solutions.',
  },
]
