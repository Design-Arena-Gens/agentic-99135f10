import SectionHeading from '@/components/SectionHeading';

export default function StatsGrid({ stats }) {
  return (
    <section style={sectionStyles}>
      <SectionHeading
        overline="Macro signals"
        title="Scale, diversity, and investment shape how India deploys AI."
        description="The size of India’s learner base, rural enrolment ratio, and multilingual context create unique requirements for AI-enabled education."
      />
      <div style={gridStyles}>
        {stats.map((item) => (
          <article key={item.label} style={cardStyles}>
            <span style={valueStyles}>{item.value}</span>
            <span style={labelStyles}>{item.label}</span>
            <p style={contextStyles}>{item.context}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const sectionStyles = {
  padding: '3.25rem 0 1.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '2.25rem'
};

const gridStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
  gap: '1.5rem'
};

const cardStyles = {
  padding: '1.75rem',
  borderRadius: '1rem',
  background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.14), rgba(14, 165, 233, 0.12))',
  border: '1px solid rgba(79, 70, 229, 0.18)',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.4rem',
  color: '#0f172a',
  boxShadow: '0 20px 30px -24px rgba(15, 23, 42, 0.4)'
};

const valueStyles = {
  fontSize: '2.4rem',
  fontWeight: 700,
  letterSpacing: '-0.02em'
};

const labelStyles = {
  fontSize: '0.95rem',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: '#1e293b'
};

const contextStyles = {
  fontSize: '0.95rem',
  lineHeight: 1.6,
  color: '#1e293b'
};
