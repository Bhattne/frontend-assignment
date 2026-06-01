function Newsletter() {
  return (
    <div style={styles.wrapper}>
      <div style={styles.left}>
        <h2 style={styles.h2}>Subscribe to<br />our newsletter</h2>
        <p style={styles.p}>To make your stay special and even more memorable</p>
      </div>
      <button style={styles.btn}>Subscribe Now</button>
    </div>
  )
}

const styles = {
  wrapper: {
    margin: '0 6% 80px',
    background: '#3D6B4F',
    borderRadius: '24px',
    padding: '80px 60px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '40px',
    flexWrap: 'wrap',
  },
  left: {},
  h2: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
    fontWeight: 400,
    color: 'white',
    lineHeight: 1.3,
  },
  p: {
    color: 'rgba(255,255,255,0.7)',
    marginTop: '12px',
    fontSize: '0.95rem',
  },
  btn: {
    background: 'white',
    color: '#3D6B4F',
    border: 'none',
    padding: '16px 40px',
    borderRadius: '50px',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'pointer',
    letterSpacing: '0.04em',
  },
}

export default Newsletter