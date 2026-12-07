import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './FAQ.module.css'

const SMART_DEFS: { term: string; description: string }[] = [
  { term: 'Specific', description: "A clear, concrete statement of what you'll do." },
  { term: 'Measurable', description: 'A number or finish line you can check yourself against.' },
  { term: 'Achievable', description: 'Realistic given your actual time, resources, and skills.' },
  { term: 'Relevant', description: 'Tied to something that actually matters to you.' },
  { term: 'Time-bound', description: 'A real date, not "eventually."' },
]

const FAQS: { question: string; answer: string }[] = [
  {
    question: 'What does SMART stand for?',
    answer:
      'Specific, Measurable, Achievable, Relevant, and Time-bound — a goal-setting framework that turns a vague idea into something concrete enough to act on.',
  },
  {
    question: 'Is SMART Goal Crafter free to use?',
    answer: "Yes. There's no account, no sign-up, and no cost — just describe your idea and build out your goal.",
  },
  {
    question: 'Do I need to create an account?',
    answer: 'No. You can start building a goal immediately, with no sign-up required.',
  },
  {
    question: 'Can I save or share the goal I create?',
    answer: 'Yes. Once your goal is complete, you can save it, and share it by email, on X, or by copying the text.',
  },
  {
    question: "What if I'm not confident my goal is realistic?",
    answer:
      'The Achievable step asks you to rate your confidence from 1 to 10, and nudges you if it looks like too big a stretch, or too easy, so you can recalibrate before committing.',
  },
]

// Mirrors the page's own visible content (the SMART_DEFS/FAQS above) — structured data is
// expected to describe what's actually on the page, same requirement the old static
// public/faq/index.html followed.
const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

const HOW_TO_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to write a SMART goal',
  description: 'Turn a rough idea into a Specific, Measurable, Achievable, Relevant, and Time-bound goal.',
  step: SMART_DEFS.map((def) => ({ '@type': 'HowToStep', name: def.term, text: def.description })),
}

export function FAQ() {
  useDocumentTitle(
    'What Is a SMART Goal? Definition & FAQ • SMART Goal Crafter',
    'What does SMART stand for? Specific, Measurable, Achievable, Relevant, Time-bound — the SMART goal framework explained, plus answers to common questions.',
    '/faq',
  )

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }} />
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOW_TO_JSON_LD) }} />
      <main className={styles.page}>
        <div className={styles.inner}>
          <h1 className={styles.heading}>What is a SMART goal?</h1>
          <p>
            A SMART goal turns a vague idea — "get healthier," "learn a language" — into something specific enough to
            actually act on. SMART stands for:
          </p>
          <dl className={styles.smartDefs}>
            {SMART_DEFS.map((def) => (
              <div key={def.term} className={styles.smartDefItem}>
                <dt className={styles.smartDefTerm}>{def.term}</dt>
                <dd className={styles.smartDefDescription}>{def.description}</dd>
              </div>
            ))}
          </dl>

          <h2 className={styles.sectionHeading}>Frequently asked questions</h2>
          {FAQS.map((faq) => (
            <div key={faq.question}>
              <h3 className={styles.questionHeading}>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <p className={styles.cta}>
            <Link to="/">Build your own SMART goal →</Link>
          </p>
        </div>
      </main>
    </>
  )
}
