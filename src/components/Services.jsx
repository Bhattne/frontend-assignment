const services = [
  {
    title: "Office of multiple interest content",
    tag: "Collaborative & partnership",
  },
  {
    title: "The hanger US Air force digital experimental",
    tag: "We talk about our weight",
  },
  {
    title: "Delta faucet content, social, digital",
    tag: "Piloting digital confidence",
  },
];

function Services() {
  return (
    <section style={styles.section}>
      {/* Progress Section */}

      <div style={styles.progress}>
        <div style={styles.leftImage}>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
            alt=""
            style={styles.circleImg}
          />
        </div>

        <div style={styles.rightText}>
          <h2 style={styles.heading}>
            See how we can
            <br />
            help you progress
          </h2>

          <p style={styles.description}>
            We add a layer of fearless insights and action that allows
            change makers to accelerate their progress in areas such
            as brand, design, digital, comms and social research.
          </p>

          <button style={styles.btn}>
            Read More →
          </button>
        </div>
      </div>

      {/* Services */}

      <div style={styles.servicesWrapper}>
        <h2 style={styles.bigHeading}>
          What we <span style={styles.highlight}>can</span>
          <br />
          offer you!
        </h2>

        <div style={styles.servicesList}>
          {services.map((item, index) => (
            <div
              key={index}
              style={styles.row}
            >
              <div style={styles.left}>
                {item.title}
              </div>

              <div style={styles.right}>
                {item.tag}
                <span style={styles.arrow}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    paddingTop: "120px",
  },

  progress: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 8%",
    marginBottom: "140px",
    flexWrap: "wrap",
    gap: "60px",
  },

  leftImage: {
    flex: 1,
  },

  circleImg: {
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    objectFit: "cover",
    maxWidth: "100%",
  },

  rightText: {
    flex: 1,
    minWidth: "300px",
  },

  heading: {
    fontSize: "70px",
    lineHeight: "1.05",
    fontWeight: "300",
    marginBottom: "30px",
  },

  description: {
    fontSize: "18px",
    lineHeight: "1.8",
    color: "#666",
    maxWidth: "500px",
  },

  btn: {
    marginTop: "30px",
    border: "none",
    background: "transparent",
    borderBottom: "1px solid black",
    cursor: "pointer",
    fontSize: "16px",
    paddingBottom: "5px",
  },

  servicesWrapper: {
    padding: "0 8%",
  },

  bigHeading: {
    fontSize: "85px",
    lineHeight: "1.1",
    fontWeight: "300",
    marginBottom: "80px",
  },

  highlight: {
    background: "#d8ead8",
    padding: "0 18px",
    borderRadius: "40px",
  },

  servicesList: {
    borderTop: "1px solid #ddd",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "45px 0",
    borderBottom: "1px solid #ddd",
    flexWrap: "wrap",
    gap: "20px",
    transition: "0.3s",
  },

  left: {
    fontSize: "24px",
    maxWidth: "350px",
  },

  right: {
    fontSize: "46px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  arrow: {
    fontSize: "35px",
  },
};

export default Services;