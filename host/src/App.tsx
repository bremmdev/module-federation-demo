import { lazy, Suspense } from 'react'
import './style.css';

const Testimonials = lazy(() => import('testimonials/Testimonials'))

const highlights = [
  {
    value: '4 live sessions',
    label: 'Build and reason about stateful edge systems step by step.',
  },
  {
    value: 'Hands-on labs',
    label: 'Model rooms, queues, rate limiters, and request coordination.',
  },
  {
    value: 'Launch ready',
    label: 'Leave with patterns you can reuse in real Cloudflare apps.',
  },
]

const topics = [
  'What Durable Objects are and when they beat stateless Workers',
  'Coordinating real-time state, locks, and request sequencing',
  'Designing object IDs, storage access, alarms, and lifecycle flows',
  'Building practical edge features like lobbies, counters, and schedulers',
]

const agenda = [
  {
    week: 'Week 1',
    title: 'Foundations of Durable Objects',
    detail: 'Core architecture, routing, object identity, and the request model.',
  },
  {
    week: 'Week 2',
    title: 'State, Storage, and Coordination',
    detail:
      'Persisting data, managing in-memory state, and handling concurrency safely.',
  },
  {
    week: 'Week 3',
    title: 'Real-Time Patterns at the Edge',
    detail:
      'Collaborative sessions, fan-out updates, alarms, and event-driven workflows.',
  },
  {
    week: 'Week 4',
    title: 'Production Delivery',
    detail:
      'Observability, failure modes, deployment strategy, and performance trade-offs.',
  },
]

export default function App() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <h1>Master Cloudflare Durable Objects for real-time apps at the edge.</h1>
          <p>
            This course is built for developers who want to move past stateless
            Workers and learn how to model coordinated, stateful systems with
            Cloudflare Durable Objects.
          </p>
        </div>

        <aside className="hero-panel" aria-label="Course snapshot">
          <p className="panel-label">Why this course</p>
          <h2>From edge curiosity to production confidence</h2>
          <p>
            Learn how Durable Objects unlock coordination, consistency, and
            low-latency stateful behavior for multiplayer apps, live dashboards,
            collaborative tools, and background workflows.
          </p>

          <div className="stat-grid">
            {highlights.map((highlight) => (
              <article className="stat-card" key={highlight.value}>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <Suspense
        fallback={
          <p>Loading testimonials...</p>
        }
      >
        <Testimonials />
      </Suspense>

      <section className="content-grid">
        <article className="card" id="curriculum">
          <span className="section-tag">What you will learn</span>
          <h2>Practical patterns for building stateful edge applications</h2>

          <ul className="topic-list">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </article>

        <article className="card accent-card">
          <span className="section-tag">Who it is for</span>
          <h2>Developers shipping interactive products on modern infrastructure</h2>
          <p>
            If you already know JavaScript or TypeScript and want a clear path into
            Cloudflare&apos;s stateful edge primitives, this course is designed to
            get you productive quickly.
          </p>
          <p>
            Expect architecture walkthroughs, implementation labs, and examples you
            can adapt into your own platforms after the course ends.
          </p>
        </article>
      </section>

      <section className="schedule card">
        <span className="section-tag">Course outline</span>
        <h2>Four weeks from fundamentals to production patterns</h2>

        <div className="timeline">
          {agenda.map((item) => (
            <article className="timeline-item" key={item.week}>
              <p className="timeline-week">{item.week}</p>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
