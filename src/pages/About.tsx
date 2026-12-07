import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './About.module.css'

export function About() {
  useDocumentTitle(
    'About • SMART Goal Crafter',
    'Meet the sisters behind this goal-tracking app, and the research on goal-setting, well-being, and sharing progress that inspired it.',
    '/about',
  )

  return (
    <>
      <main className={styles.page}>
        <div className={styles.inner}>
          <h1 className={styles.heading}>A Little About Us and Why We Built This</h1>
          <section className={styles.section}>
            <p>The idea behind this goal tracking application started with two sisters, Kate Morr and Rosey Rhyne, who wanted to be
            more intentional about how they spent their time and where they directed their energy. They began
            tracking and categorizing our own personal goals to better understand which areas of life were getting our
            attention and which were being overlooked. As they started recording their progress and encouraging each
            other along the way, they realized that this was something more people could benefit from.
            </p>
            <blockquote>"We wanted to create something that makes goal setting feel less like another item on your to-do list
            and more like an enjoyable part of building the life you want. It's about making progress, celebrating the
            little wins, and encouraging each other along the way."<br /> 
            — Kate Morr, Lead Developer & Engineering Team Manager
            </blockquote>
            <p>As an Industrial/Organizational Psychologist and Research Lead, Rosey is passionate about
            understanding what motivates people, how they achieve meaningful goals, and what contributes to a
            fulfilling life. One thing became increasingly clear: goals shouldn't be limited to professional
            accomplishments or the demands of everyday responsibilities. Relationships and families, financial well-
            being, personal growth, spirituality, and interests deserve attention, too.
            </p>
            <blockquote>"Goals give us direction, but tracking our progress helps us see just how far we've come. When we make
            space for goals across all areas of life, we're more likely to recognize opportunities for growth, celebrate
            meaningful accomplishments, and invest in the things that bring us fulfillment. A fulfilling life isn't built
            through one big achievement; it's built through the small, intentional steps we take every day toward
            what matters most." <br />
            — Rosey Rhyne, Industrial/Organizational Psychologist & Research Lead
            </blockquote>
            <p>The sisters built this platform to share that experience with others in hopes it will make goal setting
            approachable, enjoyable, and social, while giving people a place to set intentions, track progress,
            celebrate accomplishments, and encourage one another. Because they believe everyone deserves the opportunity
            to build a life that feels fulfilling, not just one that looks productive in one facet alone.
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
