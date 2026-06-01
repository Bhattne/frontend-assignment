function About() {
  return (
    <section style={styles.section}>
      <div style={styles.text}>
        <h2 style={styles.h2}>
          Tomorrow should
          <br />
          be better than today
        </h2>

        <p style={styles.p}>
          We are a team of strategists, designers,
          communicators, researchers. Together, we believe
          that progress only happens when you refuse
          to play things safe.
        </p>

        <a href="#" style={styles.btn}>
          Read more →
        </a>
      </div>

      <div style={styles.imageBox}>
        <img
          src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200"
          alt="meeting"
          style={styles.image}
        />
      </div>
    </section>
  );
}

const styles = {
  section: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "100px",
    padding: "120px 8%",
    flexWrap: "wrap",
  },

  text: {
    flex: 1,
    minWidth: "350px",
  },

  h2: {
    fontSize: "72px",
    fontWeight: "400",
    lineHeight: "1.1",
    marginBottom: "30px",
  },

  p: {
    maxWidth: "500px",
    color: "#555",
    lineHeight: "1.8",
    marginBottom: "40px",
  },

  btn: {
    textDecoration: "none",
    color: "#000",
    borderBottom: "1px solid #000",
    paddingBottom: "4px",
  },

  imageBox: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    minWidth: "350px",
  },

  image: {
    width: "520px",
    height: "520px",
    borderRadius: "50%",
    objectFit: "cover",
  },
};

export default About;