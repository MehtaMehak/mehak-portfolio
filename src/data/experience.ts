export interface ExperienceEntry {
  id: string
  company: string
  role: string
  period: string
  bullets: string[]
}

export const experience: ExperienceEntry[] = [
  {
    id: 'orange-mantra',
    company: 'Orange Mantra',
    role: 'Business Development Executive',
    period: 'August 2024 – June 2025',
    bullets: [
      'Analysed CRM, lead and campaign data using SQL and Excel to identify funnel drop-offs, conversion trends and business opportunities.',
      'Built interactive Power BI dashboards using DAX for funnel conversion, response time, campaign performance and ROI.',
      'Automated recurring KPI reporting using Excel Power Query and Pivot Tables.',
      'Collaborated with marketing, sales and business teams to analyse campaigns, evaluate A/B tests and present data-driven recommendations.',
    ],
  },
]
