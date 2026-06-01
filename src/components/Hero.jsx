function Hero() {
  return (
    <section style={styles.hero}>
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <h1 style={styles.h1}>
        The thinkers and
        <br />
        doers were <span style={styles.yellow}>changing</span>
        <br />
        the <span style={styles.green}>status</span> Quo with
      </h1>

      <p style={styles.sub}>
        We are a team of strategists, designers, communicators and researchers.
        Together, we believe that progress only happens when you refuse to play
        things safe.
      </p>

      <div style={styles.avatars}>
        {[11, 22, 33, 44, 55].map((n, index) => (
          <div
            key={n}
            style={{
              ...styles.avatarWrap,
              marginTop:
                index === 1
                  ? "50px"
                  : index === 3
                  ? "70px"
                  : "0px",
            }}
          >
            <img
              src={`https://i.pravatar.cc/300?img=${n}`}
              alt="team"
              style={styles.avatarImg}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  hero: {
    position: "relative",
    padding: "140px 6% 120px",
    textAlign: "center",
    overflow: "hidden",
  },

  blob1: {
    position: "absolute",
    width: "220px",
    height: "220px",
    background: "#e9f2eb",
    borderRadius: "50%",
    left: "-60px",
    top: "50px",
    zIndex: -1,
  },

  blob2: {
    position: "absolute",
    width: "180px",
    height: "180px",
    background: "#f7e8a6",
    borderRadius: "50%",
    right: "-40px",
    top: "120px",
    zIndex: -1,
  },

  h1: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
    fontWeight: "300",
    lineHeight: "1.05",
    maxWidth: "1200px",
    margin: "0 auto",
    letterSpacing: "-2px",
  },

  yellow: {
    background: "#f3e6a0",
    borderRadius: "40px",
    padding: "0 22px",
  },

  green: {
    background: "#cfe7d2",
    borderRadius: "40px",
    padding: "0 22px",
  },

  sub: {
    maxWidth: "700px",
    margin: "45px auto 90px",
    color: "#666",
    lineHeight: "1.9",
    fontSize: "1.05rem",
  },

  avatars: {
    display: "flex",
    justifyContent: "center",
    gap: "24px",
    flexWrap: "wrap",
  },

  avatarWrap: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    overflow: "hidden",
    boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
    animation: "float 4s ease-in-out infinite",
  },

  avatarImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
};

export default Hero;