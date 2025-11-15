import SectionHeading from '@/components/SectionHeading';

export default function PolicyCallouts({ items }) {
  return (
    <section id="policy" style={sectionStyles}>
      <SectionHeading
        overline="Policy watch"
        title="Key programmes guiding responsible AI adoption in Indian education."
        description="Understanding these initiatives helps align product roadmaps with regulatory priorities and funding pathways."
      />
      <div style={calloutContainerStyles}>
        {items.map((item) => (
          <article key={item.title} style={calloutStyles}>
            <h3 style={titleStyles}>{item.title}</h3>
            <p style={descriptionStyles}>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const sectionStyles = {
  padding: '3.5rem 0',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem'
};

const calloutContainerStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '1.5rem'
};

const calloutStyles = {
  padding: '1.6rem',
  borderRadius: '1rem',
  background: '#ffffff',
  border: '1px solid rgba(148, 163, 184, 0.22)',
  boxShadow: '0 18px 32px -28px rgba(15, 23, 42, 0.45)',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.8rem'
};

const titleStyles = {
  fontSize: '1.2rem',
  fontWeight: 700,
  color: '#1e293b'
};

const descriptionStyles = {
  fontSize: '0.98rem',
  lineHeight: 1.7,
  color: '#475569'
};
