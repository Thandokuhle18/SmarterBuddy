import { AppShell, type AppNavItem } from '../components/layout/AppShell';
import { GlassCard } from '../components/layout/GlassCard';

const navItems: AppNavItem[] = [
  { label: 'Home', href: '/__design', icon: 'home' },
  { label: 'Lessons', href: '/lessons', icon: 'book' },
  { label: 'Progress', href: '/progress', icon: 'award' },
  { label: 'Careers', href: '/careers', icon: 'compass' },
];

export function DesignPreview() {
  return (
    <AppShell greeting="Good afternoon, learner" navItems={navItems}>
      <section className="design-preview__hero" aria-label="Learning summary">
        <div>
          <p className="design-preview__eyebrow">Your learning journey</p>
          <h1>Keep building your skills.</h1>
        </div>
        <div className="design-preview__number" aria-label="4 topics in progress">
          04
        </div>
      </section>

      <section className="design-preview__up-next" aria-labelledby="design-up-next">
        <div>
          <p className="design-preview__eyebrow">Up next</p>
          <h2 id="design-up-next">Review before your next quiz.</h2>
        </div>
        <span className="design-preview__action">Start lesson</span>
      </section>

      <section className="design-preview__section" aria-labelledby="design-topics">
        <h2 id="design-topics">Topic progress</h2>
        <div className="design-preview__tiles">
          <article className="topic-tile topic-tile--forest">
            <span>Mathematics</span>
            <strong>Linear equations</strong>
          </article>
          <article className="topic-tile topic-tile--bronze">
            <span>Life Sciences</span>
            <strong>Cells and tissues</strong>
          </article>
          <article className="topic-tile topic-tile--deep">
            <span>Mathematics</span>
            <strong>Fractions and decimals</strong>
          </article>
        </div>
      </section>

      <div className="design-preview__columns">
        <section className="design-preview__section" aria-labelledby="design-lessons">
          <h2 id="design-lessons">Continue learning</h2>
          <GlassCard className="design-preview__list">
            <a href="/lessons" className="design-preview__row">
              <span>
                <strong>Algebraic expressions</strong>
                <small>Mathematics · Grade 9</small>
              </span>
              <span className="design-preview__chevron" aria-hidden="true">
                ›
              </span>
            </a>
            <a href="/lessons" className="design-preview__row">
              <span>
                <strong>Plant and animal cells</strong>
                <small>Life Sciences · Grade 10</small>
              </span>
              <span className="design-preview__chevron" aria-hidden="true">
                ›
              </span>
            </a>
          </GlassCard>
        </section>
        <section className="design-preview__side" aria-labelledby="design-goals">
          <GlassCard>
            <h2 id="design-goals">Your goal</h2>
            <p>Reach 80% in Linear equations</p>
            <div className="design-preview__progress" aria-label="Goal progress 60 percent">
              <span />
            </div>
            <small>60% complete</small>
          </GlassCard>
          <GlassCard>
            <h2>Explore a career</h2>
            <p>Discover where your subjects can take you.</p>
          </GlassCard>
        </section>
      </div>
    </AppShell>
  );
}
