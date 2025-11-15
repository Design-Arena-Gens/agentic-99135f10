const actionItems = [
  {
    category: 'Founders & product teams',
    items: [
      'Build offline-first and multilingual modes before advanced AI features.',
      'Run continuous bias audits on recommendation engines involving teachers and students.',
      'Bundle explainability and opt-out controls directly inside learning flows.'
    ]
  },
  {
    category: 'Educators & institutions',
    items: [
      'Prioritise teacher training that links AI outputs to classroom practise.',
      'Adopt data minimisation policies and role-based dashboard access.',
      'Use AI to augment continuous assessments rather than replace teacher judgement.'
    ]
  },
  {
    category: 'Policy makers & investors',
    items: [
      'Co-create procurement frameworks that reward transparent AI models.',
      'Fund digital public goods such as open datasets and language corpora.',
      'Tie subsidies to demonstrable learning gains and clear privacy safeguards.'
    ]
  }
];

export default function ActionChecklist() {
  return (
    <section style={sectionStyles}>
      <div style={cardStyles}>
        <h2 style={titleStyles}>Action playbook for 2024–25</h2>
        <p style={subtitleStyles}>
          A pragmatic set of moves that keep human agency at the centre while scaling AI across
          Indian classrooms and learning platforms.
        </p>
        <div style={gridStyles}>
          {actionItems.map((group) => (
            <div key={group.category} style={columnStyles}>
              <h3 style={categoryStyles}>{group.category}</h3>
              <ul style={listStyles}>
                {group.items.map((item) => (
                  <li key={item} style={listItemStyles}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const sectionStyles = {
  padding: '4rem 0 5rem'
};

const cardStyles = {
  background: 'linear-gradient(135deg, #312e81, #1e3a8a)',
  borderRadius: '1.5rem',
  padding: '3rem',
  color: '#e0f2fe',
  boxShadow: '0 30px 48px -32px rgba(15, 23, 42, 0.65)'
};

const titleStyles = {
  fontSize: '2rem',
  marginBottom: '0.75rem',
  letterSpacing: '-0.01em'
};

const subtitleStyles = {
  fontSize: '1.05rem',
  lineHeight: 1.7,
  maxWidth: '60ch',
  marginBottom: '2rem',
  color: 'rgba(224, 242, 254, 0.86)'
};

const gridStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '2rem'
};

const columnStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
};

const categoryStyles = {
  fontSize: '1.05rem',
  fontWeight: 700,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: '#bfdbfe'
};

const listStyles = {
  margin: 0,
  paddingLeft: '1.1rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.65rem'
};

const listItemStyles = {
  fontSize: '0.95rem',
  lineHeight: 1.6,
  color: '#e0f2fe'
};
