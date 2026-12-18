export interface EducationEntry {
  id: string
  title: string
  institution: string | null
  period: string | null
  note: string | null
}

export const education: EducationEntry[] = [
  {
    id: 'mba-data-science',
    title: 'MBA (Data Science)',
    institution: 'NMIMS CDOE',
    period: 'Expected December 2027',
    note: null,
  },
  {
    id: 'bba-marketing',
    title: 'BBA (Marketing)',
    institution: null,
    period: '2021',
    note: null,
  },
  {
    id: 'nextleap-ai-pm',
    title: 'NextLeap',
    institution: null,
    period: null,
    note: 'AI Product Management learning programme',
  },
]
