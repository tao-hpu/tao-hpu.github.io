import { SITE_QUESTIONS } from '@/lib/site'

export default function HeroTitle() {
  return (
    <h1 className="hero-title">
      {SITE_QUESTIONS.map(({ lead, verb }) => (
        <span key={verb}>
          {lead} <span className="underline">{verb}</span>?
        </span>
      ))}
    </h1>
  )
}
