/** Site-wide constants for metadata, sitemap, and structured data. */
export const SITE_URL = 'https://tao-hpu.github.io'
export const SITE_NAME = 'Tao An'
export const SITE_EMAIL = 'tony@fim.ai'
export const SITE_QUESTIONS = [
  { lead: 'How do LLMs', verb: 'remember' },
  { lead: 'When should they', verb: 'act' },
]
export const SITE_TAGLINE = SITE_QUESTIONS.map(({ lead, verb }) => `${lead} ${verb}?`).join(' ')
export const SITE_DESCRIPTION =
  'Tao An: AI researcher (MS in AI, Hawaii Pacific University, 2026). LLM memory, retrieval-augmented generation, and intervention timing for always-on assistants, grounded in production systems for legal and healthcare.'
export const SITE_KEYWORDS =
  'Tao An, AI Research, Machine Learning, RAG, LLM memory, intervention timing, knowledge graphs, FIM Labs, Hawaii Pacific University, Singapore'

export const PERSON_SAME_AS = [
  'https://scholar.google.com/citations?user=HBIPWm4AAAAJ',
  'https://orcid.org/0009-0006-2933-0320',
  'https://dblp.org/pid/10/2015-1',
  'https://arxiv.org/a/0009-0006-2933-0320.html',
  'https://github.com/tao-hpu',
  'https://www.linkedin.com/in/tao-hpu',
  'https://x.com/tao_an_hpu',
  'https://openreview.net/profile?id=~Tao_An3',
  'https://huggingface.co/tao-hpu',
] as const
