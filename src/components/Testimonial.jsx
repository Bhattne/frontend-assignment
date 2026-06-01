function Testimonial() {
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>
        What our customer
        <br />
        says About Us
      </h2>

      <div style={styles.card}>
        <p style={styles.quote}>
          Elementum delivered the site within the timeline as they requested.
          In the end, the client found a 50% increase in traffic within days
          since its launch. They also had an impressive ability to use
          technologies that the company hadn't used, which have also proved to
          be easy to use and reliable.
        </p>

        <div style={styles.author}>
          <img
            src="https://i.pravatar.cc/100?img=5"
            alt="client"
            style={styles.avatar}
          />

          <div>
            <h4 style={styles.name}>Sarah Johnson</h4>
            <p style={styles.role}>Marketing Director, TechCorp</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "120px 8%",
    textAlign: "center",
  },

  heading: {
  fontSize: "clamp(2rem, 5vw, 4rem)",
  fontWeight: "400",
  lineHeight: "1.2",
  marginBottom: "60px",
},
  card: {
     maxWidth: "850px",
  width: "100%",
    margin: "0 auto",
    background: "#eef5ef",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
  },

  quote: {
    lineHeight: "1.8",
    color: "#555",
    marginBottom: "30px",
  },

  author: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "15px",
  },

  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
  },

  name: {
    margin: 0,
  },

  role: {
    margin: 0,
    color: "#666",
    fontSize: "14px",
  },
};

export default Testimonial;