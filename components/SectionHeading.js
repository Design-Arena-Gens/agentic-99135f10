export default function SectionHeading({ overline, title, description }) {
  return (
    <header style={headerStyles}>
      {overline ? (
        <span style={overlineStyles}>
          {overline}
        </span>
      ) : (
        <span className="sr-only">{title}</span>
      )}
      <h2 style={titleStyles}>{title}</h2>
      <p style={descriptionStyles}>{description}</p>
    </header>
  );
}

const headerStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  maxWidth: '70ch'
};

const overlineStyles = {
  fontSize: '0.78rem',
  fontWeight: 700,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: '#6366f1'
};

const titleStyles = {
  fontSize: '2rem',
  lineHeight: 1.2,
  color: '#0f172a'
};

const descriptionStyles = {
  fontSize: '1.05rem',
  lineHeight: 1.7,
  color: '#475569'
};
