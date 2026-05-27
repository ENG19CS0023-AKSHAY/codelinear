import { FunctionComponent, useState } from "react";
import { Typography, Box, Button } from "@mui/material";
import Desktop from "../components/Desktop";
import FrameComponent5 from "../components/FrameComponent5";
import FrameComponent6 from "../components/FrameComponent6";
import ProductsContainer from "../components/ProductsContainer";
import FrameComponent7 from "../components/FrameComponent7";
import CoreFunctionality from "../components/CoreFunctionality";
import FrameComponent8 from "../components/FrameComponent8";
import CircularIcon from "../components/CircularIcon";
import styles from "./Root.module.css";

export type RootType = {};

const Root: FunctionComponent<RootType> = ({}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    closeMenu();
  };

  return (
    <Box className={styles.root}>
      {/* Fixed header — always on top */}
      <header className={styles.panelStructure}>
        <Box className={styles.essentialLinks}>
          <Typography
            className={styles.n7}
            variant="inherit"
            variantMapping={{ inherit: "h3" }}
            sx={{ fontWeight: "500", lineHeight: "120%" }}
          >
            N7
          </Typography>
          <Box className={styles.actionPoint}>
            <nav className={styles.navigateChoices}>
              <a href="#solutions" className={styles.quickNav}>
                solutions
                <img width="13.7px" height="13.7px" src="/1.png" alt="" />
              </a>
              <a href="#insights" className={styles.quickNav}>
                resources
                <img width="13.7px" height="13.7px" src="/1.png" alt="" />
              </a>
              <Box className={styles.quickNav3}>
                <a href="#contact" className={styles.aboutUs}>
                  About us
                </a>
                <img className={styles.icon} alt="" src="/11@2x.png" />
              </Box>
            </nav>
            <Button
              disableElevation
              variant="outlined"
              onClick={() => scrollTo("contact")}
              sx={{
                color: "#e9f4f9",
                fontSize: "12",
                borderColor: "#e9f4f9",
                borderRadius: "6px",
                "&:hover": { borderColor: "#e9f4f9" },
              }}
            >
              request demo
            </Button>
          </Box>
          {/* Hamburger — mobile only */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={menuOpen ? styles.spanOpen1 : ""} />
            <span className={menuOpen ? styles.spanOpen2 : ""} />
            <span className={menuOpen ? styles.spanOpen3 : ""} />
          </button>
        </Box>
        {/* Mobile dropdown */}
        {menuOpen && (
          <nav className={styles.mobileMenu}>
            <a href="#solutions" onClick={closeMenu}>
              Solutions
            </a>
            <a href="#insights" onClick={closeMenu}>
              Resources
            </a>
            <a href="#contact" onClick={closeMenu}>
              About Us
            </a>
            <button onClick={() => scrollTo("contact")}>Request Demo</button>
          </nav>
        )}
      </header>

      {/* Page content — padded so it starts below fixed header */}
      <main className={styles.products}>
        <Desktop />
        <section id="solutions">
          <FrameComponent5 />
        </section>
        <section id="cb7">
          <FrameComponent6 />
        </section>
        <ProductsContainer />
        <section className={styles.productsContainer}>
          <Box className={styles.cb7Parent}>
            <Typography
              className={styles.cb7}
              variant="inherit"
              variantMapping={{ inherit: "h2" }}
              sx={{ fontWeight: "500", lineHeight: "120%" }}
            >
              CB7
            </Typography>
            <Box className={styles.paperlessBanking}>
              <Typography
                className={styles.takeTheFull}
                variant="inherit"
                variantMapping={{ inherit: "h1" }}
                sx={{
                  fontWeight: "400",
                  lineHeight: "120%",
                  letterSpacing: "-0.01em",
                }}
              >
                Take the full advantage of going paper-less now.
              </Typography>
              <div className={styles.cb7HelpsYour}>
                CB7 helps your financial institution improve the client
                experience, automate and optimize procedures, simplify banking
                operations
              </div>
            </Box>
            <Box className={styles.functions}>
              <Box className={styles.benefits}>
                <Button
                  className={styles.benefitsChild}
                  disableElevation
                  variant="outlined"
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  sx={{
                    color: "#e9f4f9",
                    fontSize: "15",
                    borderColor: "#e9f4f9",
                    borderRadius: "10px",
                    "&:hover": { borderColor: "#e9f4f9" },
                  }}
                >
                  Contact Us
                </Button>
                <Button
                  className={styles.benefitsItem}
                  disableElevation
                  variant="contained"
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  sx={{
                    color: "#fff",
                    fontSize: "15",
                    background: "linear-gradient(106.53deg, #00b4fd, #003ace)",
                    borderRadius: "10px",
                    "&:hover": {
                      background:
                        "linear-gradient(106.53deg, #00b4fd, #003ace)",
                    },
                  }}
                >
                  REQUEST DEMO
                </Button>
              </Box>
            </Box>
          </Box>
        </section>
        <section id="n7">
          <FrameComponent7 />
        </section>
        <section id="insights">
          <CoreFunctionality />
        </section>
        <section id="case-studies">
          <FrameComponent8 />
        </section>
        <section id="contact" className={styles.footerContact}>
          <Box className={styles.institutionNote}>
            <Typography
              className={styles.takeTheFull}
              variant="inherit"
              variantMapping={{ inherit: "h1" }}
              sx={{
                fontWeight: "400",
                lineHeight: "120%",
                letterSpacing: "-0.01em",
              }}
            >
              Take the full advantage of going paper-less now.
            </Typography>
            <div className={styles.cb7HelpsYour2}>
              CB7 helps your financial institution improve the client
              experience, automate and optimize procedures, simplify banking
              operations
            </div>
          </Box>
          <Box className={styles.directionArea}>
            <Box className={styles.generalContact}>
              <Button
                className={styles.benefitsChild}
                disableElevation
                variant="outlined"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                sx={{
                  color: "#e9f4f9",
                  fontSize: "15",
                  borderColor: "#e9f4f9",
                  borderRadius: "10px",
                  "&:hover": { borderColor: "#e9f4f9" },
                }}
              >
                Contact Us
              </Button>
              <Button
                className={styles.benefitsItem}
                disableElevation
                variant="contained"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                sx={{
                  color: "#fff",
                  fontSize: "15",
                  background: "linear-gradient(106.53deg, #00b4fd, #003ace)",
                  borderRadius: "10px",
                  "&:hover": {
                    background: "linear-gradient(106.53deg, #00b4fd, #003ace)",
                  },
                }}
              >
                REQUEST DEMO
              </Button>
            </Box>
          </Box>
        </section>
        <CircularIcon />
      </main>
    </Box>
  );
};

export default Root;
