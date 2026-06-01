function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.top}>
        <div style={styles.brand}>
          <div style={styles.logo}>Elementum</div>
          <p style={styles.address}>
            1498w Fulton Ste, STE 2D<br />
            Chicago, IL 63867<br /><br />
            (123) 456-789-000<br />
            info@elementum.com
          </p>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colHead}>Company</h4>
          <ul style={styles.list}>
            {['Home','Studio','Service','Blog'].map(i => (
              <li key={i} style={styles.listItem}>{i}</li>
            ))}
          </ul>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colHead}>Terms & Policies</h4>
          <ul style={styles.list}>
            {['Privacy Policy','Terms & Conditions','Explore','Accessibility'].map(i => (
              <li key={i} style={styles.listItem}>{i}</li>
            ))}
          </ul>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colHead}>Follow Us</h4>
          <ul style={styles.list}>
            {['Instagram','LinkedIn','Youtube','Twitter'].map(i => (
              <li key={i} style={styles.listItem}>{i}</li>
            ))}
          </ul>
        </div>
      </div>

      <div style={styles.bottom}>
        <span>©2023 Elementum. All rights reserved</span>
        <span>Terms & Policies</span>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    padding: '60px 6% 40px',
    borderTop: '1px solid #e0ddd7',
  },
  top: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '50px',
    marginBottom: '50px',
  },
  brand: {},
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.4rem',
    fontWeight: 500,
    marginBottom: '16px',
  },
  address: {
    color: '#666',
    fontSize: '0.85rem',
    lineHeight: 1.8,
  },
  col: {},
  colHead: {
    fontSize: '0.78rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#666',
    marginBottom: '20px',
  },
  list: { listStyle: 'none' },
  listItem: {
    marginBottom: '12px',
    fontSize: '0.88rem',
    cursor: 'pointer',
  },
  bottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '24px',
    borderTop: '1px solid #e0ddd7',
    fontSize: '0.82rem',
    color: '#666',
    flexWrap: 'wrap',
    gap: '8px',
  },
}

export default Footer