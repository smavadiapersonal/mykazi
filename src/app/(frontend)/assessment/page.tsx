import type { Metadata } from 'next'
import { AssessmentQuiz } from '@/components/AssessmentQuiz'
import { getAssessment, getIndustries } from '@/lib/payload'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Free automation assessment',
  description: 'Answer eight quick questions and get a free, personalized plan showing which automations would save your business the most time and money.',
}

export default async function AssessmentPage({ searchParams }: { searchParams: Promise<{ industry?: string }> }) {
  const [config, industries, sp] = await Promise.all([getAssessment(), getIndustries(), searchParams])
  const names = industries.map((i) => i.name)
  const initialIndustry = sp.industry && names.includes(sp.industry) ? sp.industry : undefined
  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 40 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Free · 3 minutes</span>
          <h1>{config.headline}</h1>
          <p className="lead" style={{ margin: '0 auto' }}>
            {config.intro}
          </p>
        </div>
      </section>
      <section className="section-sm bg-mist" style={{ paddingTop: 0 }}>
        <div className="container">
          <AssessmentQuiz
            industries={names}
            tasks={(config.tasks || []).map((t) => ({ label: t.label, key: t.key }))}
            goals={(config.goals || []).map((g) => g.label)}
            initialIndustry={initialIndustry}
          />
        </div>
      </section>
    </>
  )
}
