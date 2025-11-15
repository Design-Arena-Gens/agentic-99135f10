export default function Hero() {
  return (
    <section style={containerStyles}>
      <div style={tagStyles}>Executive Brief · 2024</div>
      <h1 style={titleStyles}>
        How artificial intelligence is reshaping education in India.
      </h1>
      <p style={leadStyles}>
        India’s edtech ecosystem stands at a pivotal moment. AI can unlock personalised, inclusive
        learning for 400 million students—yet structural challenges around equity, teacher
        readiness, and governance must be solved in parallel.
      </p>
      <div style={ctaRowStyles}>
        <a className="link-hover" href="#advantages" style={primaryCtaStyles}>
          Explore advantages
        </a>
        <a className="link-hover" href="#challenges" style={secondaryCtaStyles}>
          Review risks
        </a>
      </div>
    </section>
  );
}

const containerStyles = {
  padding: '4.5rem 0 3.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.75rem'
};

const tagStyles = {
  alignSelf: 'flex-start',
  padding: '0.35rem 0.7rem',
  borderRadius: '999px',
  background: 'rgba(59, 130, 246, 0.12)',
  color: '#1d4ed8',
  fontSize: '0.8rem',
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase'
};

const titleStyles = {
  fontSize: '3rem',
  lineHeight: 1.08,
  maxWidth: '16ch'
};

const leadStyles = {
  fontSize: '1.15rem',
  lineHeight: 1.7,
  maxWidth: '70ch',
  color: '#334155'
};

const ctaRowStyles = {
  display: 'flex',
  gap: '1.1rem',
  flexWrap: 'wrap'
};

const primaryCtaStyles = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0.85rem 1.5rem',
  borderRadius: '0.75rem',
  background: 'linear-gradient(135deg, #4f46e5, #0ea5e9)',
  color: '#f8fafc',
  fontWeight: 600,
  boxShadow: '0 12px 24px rgba(79, 70, 229, 0.28)'
};

const secondaryCtaStyles = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0.85rem 1.3rem',
  borderRadius: '0.75rem',
  background: 'rgba(148, 163, 184, 0.16)',
  color: '#1e293b',
  fontWeight: 600
};
