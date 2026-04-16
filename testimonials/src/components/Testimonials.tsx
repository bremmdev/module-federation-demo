import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Maya Chen',
    role: 'Senior Frontend Engineer at Finch',
    testimonial:
      'The Durable Objects sessions finally made coordination patterns click for me. I shipped a collaborative queue prototype the same week and understood why each trade-off mattered.',
  },
  {
    name: 'Ethan Brooks',
    role: 'Platform Engineer at Northstar',
    testimonial:
      'Most edge content stays abstract. This course stayed practical, with examples that felt production-ready and a clear path from object design to live real-time features.',
  },
  {
    name: 'Priya Raman',
    role: 'Indie SaaS Founder',
    testimonial:
      'I came in knowing Workers, but not when to reach for Durable Objects. The labs gave me a repeatable mental model for presence, locks, and low-latency state.',
  },
];

function initialsFromName(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className={styles.header}>
        <span className={styles.pill}>Testimonials</span>
        <h2 id="testimonials-title" className={styles.title}>
          Developers said about{' '}
          <span className={styles.titleAccent}>Durable Objects</span>
        </h2>
        <p className={styles.lede}>
          Real feedback from people who wanted practical edge patterns, not
          slide-deck theory.
        </p>
      </div>

      <div className={styles.grid}>
        {testimonials.map((item, index) => (
          <article className={styles.card} key={item.name}>
            <header className={styles.cardTop}>
              <div
                className={styles.avatar}
                data-variant={(index % 3) as 0 | 1 | 2}
                aria-hidden
              >
                {initialsFromName(item.name)}
              </div>
              <div className={styles.meta}>
                <p className={styles.name}>{item.name}</p>
                <p className={styles.role}>{item.role}</p>
              </div>
            </header>

            <blockquote className={styles.quote}>
              <p>{item.testimonial}</p>
            </blockquote>

            <div
              className={styles.stars}
              aria-label="Rating: 5 out of 5 stars"
            >
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={styles.star} aria-hidden>
                  ★
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className={styles.pagination} aria-hidden>
        <span className={styles.pageBarActive} />
        <span className={styles.pageBar} />
        <span className={styles.pageBar} />
      </div>
    </section>
  );
}
