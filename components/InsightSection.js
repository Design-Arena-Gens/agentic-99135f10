import InsightCard from '@/components/InsightCard';
import SectionHeading from '@/components/SectionHeading';

export default function InsightSection({ id, overline, title, description, items }) {
  return (
    <section id={id} style={sectionStyles}>
      <SectionHeading overline={overline} title={title} description={description} />
      <div style={gridStyles}>
        {items.map((item) => (
          <InsightCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

const sectionStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2.25rem',
  padding: '3rem 0'
};

const gridStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '1.75rem'
};
