export default function InsightCard({ title, summary, bulletPoints }) {
  return (
    <article style={cardStyles}>
      <h3 style={titleStyles}>{title}</h3>
      <p style={summaryStyles}>{summary}</p>
      <ul style={listStyles}>
        {bulletPoints.map((point) => (
          <li key={point} style={listItemStyles}>
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}

const cardStyles = {
  padding: '1.75rem',
  borderRadius: '1.1rem',
  background: '#ffffff',
  border: '1px solid rgba(148, 163, 184, 0.22)',
  boxShadow: '0 24px 40px -32px rgba(15, 23, 42, 0.35)',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.1rem'
};

const titleStyles = {
  fontSize: '1.3rem',
  lineHeight: 1.4,
  color: '#1e293b'
};

const summaryStyles = {
  fontSize: '0.98rem',
  lineHeight: 1.6,
  color: '#475569'
};

const listStyles = {
  margin: 0,
  paddingLeft: '1.1rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.65rem',
  color: '#1e293b'
};

const listItemStyles = {
  fontSize: '0.95rem',
  lineHeight: 1.55,
  color: '#334155'
};
