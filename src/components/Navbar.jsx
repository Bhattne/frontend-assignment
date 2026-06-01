import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>Elementum</div>

      <ul
        style={{
          ...styles.navLinks,
          ...(window.innerWidth <= 768 ? { display: "none" } : {}),
        }}
      >
        {["Home", "Studio", "Services", "Contact", "FAQs"].map((item) => (
          <li key={item} style={styles.navItem}>
            {item}
          </li>
        ))}
      </ul>

      <button style={styles.hamburger} onClick={() => setOpen(!open)}>
        ☰
      </button>

      {open && (
        <div style={styles.mobileMenu}>
          {["Home", "Studio", "Services", "Contact", "FAQs"].map((item) => (
            <div key={item} style={styles.mobileItem}>
              {item}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "25px 6%",
    borderBottom: "1px solid #e0ddd7",
    background: "#f5f3ee",
    position: "sticky",
    top: 0,
    zIndex: 999,
  },

  logo: {
    fontSize: "2rem",
    fontWeight: "500",
    fontFamily: "'Outfit', sans-serif",
  },

  navLinks: {
    display: "flex",
    listStyle: "none",
    gap: "40px",
  },

  navItem: {
    cursor: "pointer",
    color: "#666",
    transition: "0.3s",
  },

  hamburger: {
    fontSize: "28px",
    background: "none",
    border: "none",
    cursor: "pointer",
    display: window.innerWidth <= 768 ? "block" : "none",
  },

  mobileMenu: {
    position: "absolute",
    top: "80px",
    left: 0,
    width: "100%",
    background: "#f5f3ee",
    borderTop: "1px solid #ddd",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  mobileItem: {
    cursor: "pointer",
    fontSize: "18px",
  },
};

export default Navbar;