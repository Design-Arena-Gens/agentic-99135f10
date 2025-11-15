export default function PageShell({ children }) {
  return (
    <>
      <header style={headerStyles}>
        <div style={headerContainerStyles}>
          <div style={logoStyles}>AI in Indian EdTech</div>
          <nav style={navStyles}>
            <a className="link-hover" href="#advantages">Advantages</a>
            <a className="link-hover" href="#challenges">Challenges</a>
            <a className="link-hover" href="#policy">Policy</a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer style={footerStyles}>
        <div style={footerContainerStyles}>
          <p>
            Built to highlight how artificial intelligence is shaping education in India. Data sourced
            from public reports and sector analyses.
          </p>
          <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
            Last updated {new Date().getFullYear()} · Designed for policy analysts, educators, and edtech
            founders.
          </p>
        </div>
      </footer>
    </>
  );
}

const headerStyles = {
  position: 'sticky',
  top: 0,
  zIndex: 20,
  backdropFilter: 'blur(16px)',
  background: 'rgba(246, 248, 251, 0.9)',
  borderBottom: '1px solid rgba(148, 163, 184, 0.2)'
};

const headerContainerStyles = {
  width: 'min(1100px, 94vw)',
  margin: '0 auto',
  padding: '1.4rem 0.75rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
};

const logoStyles = {
  fontWeight: 700,
  fontSize: '1.05rem',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  color: '#4338ca'
};

const navStyles = {
  display: 'flex',
  gap: '1.5rem',
  fontSize: '0.95rem',
  fontWeight: 500,
  color: '#1e293b'
};

const footerStyles = {
  padding: '3rem 0 3.5rem',
  background:
    'linear-gradient(180deg, rgba(79, 70, 229, 0.08) 0%, rgba(14, 165, 233, 0.1) 100%)',
  borderTop: '1px solid rgba(148, 163, 184, 0.25)'
};

const footerContainerStyles = {
  width: 'min(1100px, 94vw)',
  margin: '0 auto',
  color: '#1e293b',
  lineHeight: 1.6,
  fontSize: '0.95rem'
};
