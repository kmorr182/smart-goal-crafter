import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './Research.module.css'

export function Research() {
  useDocumentTitle(
    'Backed by Research • SMART Goal Crafter',
    'The research on goal-setting, well-being, and sharing progress with others that inspired this app.',
    '/research',
  )

  return (
    <>
      <main className={styles.page}>
        <div className={styles.inner}>
          <h1 className={styles.heading}>Backed by Research</h1>
          <section className={styles.section}>
            <h3>Building a Life, Not Just Managing One: Why Adults Need Goals Across All Areas of Life</h3>
            <p>
              Between changing workplaces, financial pressures, family responsibilities, and an unpredictable world,
              it's easy to spend our days reacting to whatever needs attention next. We make work deadlines, manage
              household responsibilities, and keep everyone else's schedules moving. But when was the last time we
              made a plan for the things that make our own lives more fulfilling? In a world where so much feels
              outside our control, being intentional about what matters to us has never been more important.
              Research suggests that goals can do more than help us accomplish tasks. A recent study by Sosin and
              Neubauer (2024) found that pursuing goals for personally meaningful reasons was associated with
              greater satisfaction of basic psychological needs and improved day-to-day well-being. In other words,
              it's not just about checking things off a list. It's about making progress toward things that genuinely
              matter to us.
            </p>
            <p>
              And those goals shouldn't stop at the office. Researchers studying the concept of life crafting emphasize
              the importance of setting meaningful goals across multiple areas of life, including career, relationships,
              family, leisure, and personal interests (Napier et al., 2024). A fulfilling life is made up of more than
              professional accomplishments. It also includes the experiences, relationships, and personal milestones
              that make life feel worthwhile.
            </p>
            <p>
              The good news? You don't have to figure it all out alone. Recent research found that sharing personal
              goals with others can increase the support people receive and help facilitate goal pursuit (Peetz,
              Buehler, & Wells, 2025). So make planning a little more fun: set goals, celebrate small wins, track your
              progress, and share your journey with friends. Whether you're working toward a financial milestone,
              planning more family time, tackling a home project, or finally making time for yourself, every step
              counts. Because a fulfilling life isn't just about getting everything done. It's about making time for the
              things that matter most to you.
            </p>
            <h3>Turning Intention Into Action</h3>
            <p>
              Knowing what matters to us is one thing but making time for it is another. That's why we built this goal
              tracking application: to help people move beyond simply managing their daily responsibilities and start making
              intentional progress toward the life they want. By bringing goals from every area of life together in one
              place, you can keep track of milestones, celebrate progress, and share your journey with friends along the way.
            </p>
            <h4>References</h4>
            <p>
              Napier, A. D., Slemp, G. R., & Vella-Brodrick, D. A. (2024). Life Crafting and Self-Determination: An
              Intervention to Help Emerging Adults Create an Authentic and Meaningful Life. <em>Emerging
              Adulthood, 12(4).</em> Doi: <a href="https://doi.org/10.1177/21676968241252196" target='_blank'>Reference Link</a>
            </p>
            <p>
              Peetz, J., Buehler, R., & Wells, T. (2025, published online; 2026 issue). Goals Out Loud: Telling Others
              About a Goal Increases Support Received and Facilitates Goal Pursuit. <em>Personality and Social
              Psychology Bulletin, 52(10), 3447–3463.</em> Doi: <a href="https://doi.org/10.1177/01461672251382271" target='_blank'>Reference Link</a>
            </p>
            <p>
              Sosin, A., & Neubauer, A. B. (2024). Why we do what we do matters for how we feel: Links among
              autonomous goal regulation, need fulfillment, and well-being in daily life. <em>Journal of Personality
              and Social Psychology, 127(5), 1103–1125.</em> Doi: <a href="https://doi.org/10.1037/pspp0000522" target='_blank'>Reference Link</a>
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
